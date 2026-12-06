/**
 *  Copyright (C) 2026 Jan Leigh Muñoz
 *
 *  This program is free software: you can redistribute it and/or modify
 *  it under the terms of the GNU Affero General Public License as published
 *  by the Free Software Foundation, either version 3 of the License, or
 *  (at your option) any later version.
 *
 *  This program is distributed in the hope that it will be useful,
 *  but WITHOUT ANY WARRANTY; without even the implied warranty of
 *  MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 *  GNU Affero General Public License for more details.
 *
 *  You should have received a copy of the GNU Affero General Public License
 *  along with this program.  If not, see <https://www.gnu.org/licenses/>.
 */

import type { BaseClient } from "@lib/BaseClient";
import { ApplyOptions } from "@sapphire/decorators";
import { Events, Listener, type ListenerOptions } from "@sapphire/framework";
import { clearSkipVotes } from "@utils/permissions";

@ApplyOptions<ListenerOptions>({
	once: true,
	event: Events.ClientReady,
})
export class AloneListener extends Listener<typeof Events.ClientReady> {
	public run() {
		const client = this.container.client as BaseClient;
		const interval = setInterval(
			() => {
				for (const player of client.riffy.players.values()) {
					if (!player.current || !player.playing || player.paused)
						continue;

					const guild = client.guilds.cache.get(player.guildId);
					const voiceChannel = guild?.members.me?.voice.channel;
					if (!voiceChannel || voiceChannel.members.size !== 1)
						continue;

					clearSkipVotes(client, player.guildId);
					player.destroy();
					this.container.logger.info(
						`Disconnected from voice channel because the bot was alone while playing at guild: ${player.guildId}`,
					);
				}
			},
			2 * 60 * 1000,
		);

		interval.unref();
	}
}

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

import { ApplyOptions } from "@sapphire/decorators";
import {
	ApplicationCommandRegistry,
	Awaitable,
	Command,
	RegisterBehavior,
} from "@sapphire/framework";
import { MessageFlags } from "discord.js";

import { parsers } from "@/lib/utils";
import { createMusicStatusContainer } from "@/lib/utils/commands/music";

@ApplyOptions<Command.Options>({
	name: "autoplay",
	description:
		"Automatically play songs related to the one you are currently listening to",
	fullCategory: ["Music"],
	preconditions: [
		"HasActivePlayerPrecondition",
		"InVoiceChannelPrecondition",
		"SameVoiceChannelPrecondition",
		"DJPrecondition",
	],
})
export class AutoplayCommand extends Command {
	public override registerApplicationCommands(
		registry: ApplicationCommandRegistry,
	): Awaitable<void> {
		registry.registerChatInputCommand(
			(builder) =>
				builder.setName(this.name).setDescription(this.description),
			{
				behaviorWhenNotIdentical: RegisterBehavior.Overwrite,
			},
		);
	}

	public async chatInputRun(
		interaction: Command.ChatInputCommandInteraction,
	) {
		const player = this.container.client.riffy.players.get(
			interaction.guildId!,
		)!;
		player.isAutoplay = !player.isAutoplay;

		const checkmark = parsers.getEmoji("checkmark")?.toString() ?? "✅";
		const greytick = parsers.getEmoji("greytick")?.toString() ?? "🗳️";
		const emoji = player.isAutoplay ? checkmark : greytick;
		return interaction.reply({
			components: [
				createMusicStatusContainer(
					`Autoplay mode is now **${player.isAutoplay ? "enabled" : "disabled"}**.`,
					emoji,
				),
			],
			flags: MessageFlags.IsComponentsV2,
		});
	}
}

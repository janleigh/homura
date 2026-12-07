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

import {
	FILTER_PRECONDITIONS,
	getFilterEnabled,
	getFilterNumber,
	replyWithFilterStatus,
} from "@commandUtils/filters";
import { ApplyOptions } from "@sapphire/decorators";
import {
	type ChatInputCommand,
	Command,
	RegisterBehavior,
} from "@sapphire/framework";

@ApplyOptions<Command.Options>({
	name: "bassboost",
	description: "Boost the bass in the current music",
	fullCategory: ["Filters"],
	preconditions: [...FILTER_PRECONDITIONS],
})
export class BassboostCommand extends Command {
	public override registerApplicationCommands(
		registry: ChatInputCommand.Registry,
	) {
		registry.registerChatInputCommand(
			(builder) =>
				builder
					.setName(this.name)
					.setDescription(this.description)
					.addBooleanOption((option) =>
						option
							.setName("enabled")
							.setDescription("Whether to enable the filter")
							.setRequired(true),
					)
					.addNumberOption((option) =>
						option
							.setName("value")
							.setDescription("Bassboost level (1-5)")
							.setMinValue(1)
							.setMaxValue(5),
					),
			{ behaviorWhenNotIdentical: RegisterBehavior.Overwrite },
		);
	}

	public async chatInputRun(
		interaction: Command.ChatInputCommandInteraction,
	) {
		const player = this.container.client.riffy.players.get(
			interaction.guildId!,
		)!;
		const enabled = getFilterEnabled(interaction);

		player.filters.setBassboost(enabled, {
			value: getFilterNumber(interaction, "value", 5),
		});

		return replyWithFilterStatus(interaction, "Bassboost", enabled);
	}
}

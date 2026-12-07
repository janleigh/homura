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
	name: "channelmix",
	description: "Mix the left and right audio channels",
	fullCategory: ["Filters"],
	preconditions: [...FILTER_PRECONDITIONS],
})
export class ChannelMixCommand extends Command {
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
							.setName("left-to-left")
							.setDescription("Left channel sent to left output"),
					)
					.addNumberOption((option) =>
						option
							.setName("left-to-right")
							.setDescription(
								"Left channel sent to right output",
							),
					)
					.addNumberOption((option) =>
						option
							.setName("right-to-left")
							.setDescription(
								"Right channel sent to left output",
							),
					)
					.addNumberOption((option) =>
						option
							.setName("right-to-right")
							.setDescription(
								"Right channel sent to right output",
							),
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

		player.filters.setChannelMix(enabled, {
			leftToLeft: getFilterNumber(interaction, "left-to-left", 1),
			leftToRight: getFilterNumber(interaction, "left-to-right", 0),
			rightToLeft: getFilterNumber(interaction, "right-to-left", 0),
			rightToRight: getFilterNumber(interaction, "right-to-right", 1),
		});

		return replyWithFilterStatus(interaction, "Channel mix", enabled);
	}
}

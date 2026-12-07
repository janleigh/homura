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
	name: "distortion",
	description: "Add a distortion effect to the current music",
	fullCategory: ["Filters"],
	preconditions: [...FILTER_PRECONDITIONS],
})
export class DistortionCommand extends Command {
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
							.setName("sin-offset")
							.setDescription("Sine offset"),
					)
					.addNumberOption((option) =>
						option
							.setName("sin-scale")
							.setDescription("Sine scale"),
					)
					.addNumberOption((option) =>
						option
							.setName("cos-offset")
							.setDescription("Cosine offset"),
					)
					.addNumberOption((option) =>
						option
							.setName("cos-scale")
							.setDescription("Cosine scale"),
					)
					.addNumberOption((option) =>
						option
							.setName("tan-offset")
							.setDescription("Tangent offset"),
					)
					.addNumberOption((option) =>
						option
							.setName("tan-scale")
							.setDescription("Tangent scale"),
					)
					.addNumberOption((option) =>
						option
							.setName("offset")
							.setDescription("Overall offset"),
					)
					.addNumberOption((option) =>
						option.setName("scale").setDescription("Overall scale"),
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

		player.filters.setDistortion(enabled, {
			sinOffset: getFilterNumber(interaction, "sin-offset", 0),
			sinScale: getFilterNumber(interaction, "sin-scale", 1),
			cosOffset: getFilterNumber(interaction, "cos-offset", 0),
			cosScale: getFilterNumber(interaction, "cos-scale", 1),
			tanOffset: getFilterNumber(interaction, "tan-offset", 0),
			tanScale: getFilterNumber(interaction, "tan-scale", 1),
			offset: getFilterNumber(interaction, "offset", 0),
			scale: getFilterNumber(interaction, "scale", 1),
		});

		return replyWithFilterStatus(interaction, "Distortion", enabled);
	}
}

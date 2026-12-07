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

import { createMusicStatusContainer } from "@commandUtils/music/status";
import type { Command } from "@sapphire/framework";
import { MessageFlags } from "discord.js";

export const FILTER_PRECONDITIONS = [
	"HasActivePlayerPrecondition",
	"InVoiceChannelPrecondition",
	"SameVoiceChannelPrecondition",
	"DJPrecondition",
] as const;

export function getFilterEnabled(
	interaction: Command.ChatInputCommandInteraction,
): boolean {
	return interaction.options.getBoolean("enabled", true);
}

export function getFilterNumber(
	interaction: Command.ChatInputCommandInteraction,
	name: string,
	defaultValue: number,
): number {
	return interaction.options.getNumber(name) ?? defaultValue;
}

export function replyWithFilterStatus(
	interaction: Command.ChatInputCommandInteraction,
	filterName: string,
	enabled: boolean,
) {
	return interaction.reply({
		components: [
			createMusicStatusContainer(
				`${filterName} filter ${enabled ? "enabled" : "disabled"}.`,
				enabled ? "🎚️" : "🎵",
			),
		],
		flags: MessageFlags.IsComponentsV2,
	});
}

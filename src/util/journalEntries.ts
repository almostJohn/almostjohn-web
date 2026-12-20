import type { ComponentType } from "react";
import { BeyondDiscordBots } from "@/components/journal/entries/BeyondDiscordBots";
import { FromDiscordBots } from "@/components/journal/entries/FromDiscordBots";

type JournalEntry = {
	title: string;
	description: string;
	date: string;
	readingTime: number;
	Content: ComponentType;
};

export const journalEntries: Record<string, JournalEntry> = {
	"from-discord-bots-to-software-engineering": {
		title: "From Discord Bots to Software Engineering",
		description:
			"My journey from building Discord bots to becoming a software engineer.",
		date: "December 2026",
		readingTime: 4,
		Content: FromDiscordBots,
	},
	"beyond-discord-bots": {
		title: "Beyond Discord Bots",
		description:
			"How curiosity about Discord bot dashboards led me into web development, React, Tailwind CSS, and my first portfolio.",
		date: "December 2026",
		readingTime: 4,
		Content: BeyondDiscordBots,
	},
};

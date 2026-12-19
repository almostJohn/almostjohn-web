import type { ComponentType } from "react";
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
};

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { truncate } from "@/util/truncate";

const journalEntries: { slug: string; title: string; date: string }[] = [
	{
		slug: "from-discord-bots-to-software-engineering",
		title: "From Discord Bots to Software Engineering",
		date: "December 2026",
	},
	{
		slug: "beyond-discord-bots",
		title: "Beyond Discord Bots",
		date: "December 2026",
	},
];

export function JournalList() {
	return (
		<div className="flex flex-col divide-y divide-neutral-800 before:border-t before:border-neutral-800 last:border-b last:border-neutral-800">
			{journalEntries.map((journal) => (
				<Link
					key={journal.slug}
					href={`/journal/${journal.slug}`}
					className="group flex w-full items-center justify-between overflow-hidden py-3"
				>
					<div className="flex min-w-0 items-center gap-2">
						<span className="text-sm text-neutral-400">{journal.date}</span>
						<p title={journal.title} className="truncate text-sm font-medium">
							{truncate(journal.title, 28)}
						</p>
					</div>
					<div className="mr-4">
						<ArrowUpRight className="size-4 shrink-0 opacity-0 transition-opacity group-hover:opacity-100" />
					</div>
				</Link>
			))}
		</div>
	);
}

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { JournalTabs } from "@/components/JournalTabs";

const journalEntries: { slug: string; title: string }[] = [
	{
		slug: "from-discord-bots-to-software-engineering",
		title: "From Discord Bots to Software Engineering",
	},
	{
		slug: "beyond-discord-bots",
		title: "Beyond Discord Bots",
	},
];

export function JournalList() {
	return (
		<JournalTabs
			myJourneyChildren={
				<div className="flex flex-col divide-y divide-neutral-800">
					{journalEntries.map((journal) => (
						<Link
							key={journal.slug}
							href={`/journal/${journal.slug}`}
							className="group flex w-full items-center justify-between py-2"
						>
							<p className="text-sm font-medium">{journal.title}</p>
							<div className="mr-4">
								<ArrowUpRight className="size-4 shrink-0 opacity-0 transition-opacity group-hover:opacity-100" />
							</div>
						</Link>
					))}
				</div>
			}
			experiencesChildren={<EmptyList />}
			technicalChildren={<EmptyList />}
		/>
	);
}

function EmptyList() {
	return (
		<div className="flex flex-col items-center justify-center rounded-md border-2 border-dashed border-neutral-800 p-10 text-center">
			<p className="text-center text-sm text-neutral-500">
				No entries yet. Come back later.
			</p>
		</div>
	);
}

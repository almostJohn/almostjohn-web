import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { journalEntries } from "@/util/journalEntries";

type JournalPageProps = {
	params: Promise<{
		slug: string;
	}>;
};

export async function generateMetadata({
	params,
}: JournalPageProps): Promise<Metadata> {
	const { slug } = await params;
	const entry = journalEntries[slug];

	if (!entry) {
		return {
			title: "Journal Not Found",
		};
	}

	return {
		title: entry.title,
		description: entry.description,
	};
}

export default async function JournalPage({ params }: JournalPageProps) {
	const { slug } = await params;
	const entry = journalEntries[slug];

	if (!entry) {
		notFound();
	}

	const EntryContent = entry.Content;

	return (
		<div className="flex flex-col gap-6 sm:gap-8">
			<header className="flex flex-col gap-2">
				<div className="flex items-center gap-2">
					<p className="text-sm text-neutral-500">{entry.date}</p>
					<span className="text-sm text-neutral-500">•</span>
					<p className="text-sm text-neutral-500">
						{entry.readingTime}min read
					</p>
				</div>
				<h1 className="text-2xl font-bold">{entry.title}</h1>
				<p className="text-sm leading-relaxed text-pretty text-neutral-400">
					{entry.description}
				</p>
			</header>
			<EntryContent />
		</div>
	);
}

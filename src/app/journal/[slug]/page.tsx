import { ChevronLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/Container";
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
		<Container className="mx-auto mt-8 w-full max-w-2xl p-4 sm:mt-10 sm:p-6">
			<div className="flex flex-col gap-6 sm:gap-8">
				<header className="flex flex-col gap-2">
					<p className="text-sm text-neutral-500">{entry.date}</p>
					<h1 className="text-2xl font-bold">{entry.title}</h1>
					<p className="text-sm leading-relaxed text-pretty text-neutral-400">
						{entry.description}
					</p>
				</header>
				<EntryContent />
				<div className="-mt-4 flex flex-col gap-4">
					<div className="w-full border-t border-neutral-800" />
					<div className="flex items-center justify-between">
						<Link
							href="/"
							className="inline-flex h-9 items-center justify-center gap-2 rounded-md bg-neutral-800 px-3 py-2 text-sm font-medium whitespace-nowrap hover:underline"
						>
							<ChevronLeft className="size-4 shrink-0" /> Go Back
						</Link>
						<div className="text-right">
							<p className="text-sm text-neutral-500">
								{entry.readingTime} min read
							</p>
						</div>
					</div>
				</div>
			</div>
		</Container>
	);
}

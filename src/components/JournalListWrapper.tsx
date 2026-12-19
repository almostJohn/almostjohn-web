import { JournalList } from "@/components/JournalList";

export function JournalListWrapper() {
	return (
		<div className="flex flex-col gap-2">
			<JournalList />
			<div className="-mt-2 w-full border-t border-neutral-800" />
		</div>
	);
}

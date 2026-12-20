"use client";

import type React from "react";
import { useState } from "react";
import { cn } from "@/util/cn";

type Tab = "my_journey" | "experiences" | "technical";

type JournalTabsProps = {
	myJourneyChildren: React.ReactNode;
	experiencesChildren: React.ReactNode;
	technicalChildren: React.ReactNode;
};

const tabItems: { id: Tab; label: string }[] = [
	{
		id: "my_journey",
		label: "My Journey",
	},
	{
		id: "experiences",
		label: "Experiences",
	},
	{
		id: "technical",
		label: "Technical",
	},
];

export function JournalTabs({
	myJourneyChildren,
	experiencesChildren,
	technicalChildren,
}: JournalTabsProps) {
	const [activeTab, setActiveTab] = useState<Tab>("my_journey");

	const tabContent: Record<Tab, React.ReactNode> = {
		my_journey: myJourneyChildren,
		experiences: experiencesChildren,
		technical: technicalChildren,
	};

	return (
		<div className="flex flex-col gap-4">
			<div className="flex items-center">
				{tabItems.map((tab) => (
					<button
						key={tab.id}
						type="button"
						onClick={() => setActiveTab(tab.id)}
						className={cn(
							"inline-flex h-8 items-center justify-center rounded-md px-3 py-2 text-sm font-medium whitespace-nowrap transition-colors duration-200",
							activeTab === tab.id && "bg-neutral-800",
						)}
						aria-label={tab.label}
						aria-labelledby={tab.label}
					>
						{tab.label}
					</button>
				))}
			</div>
			<div className="-mt-2 w-full border-t border-neutral-800" />
			<div className="-mt-2">{tabContent[activeTab]}</div>
		</div>
	);
}

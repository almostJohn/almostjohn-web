"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { truncate } from "@/util/truncate";

const links = [
	{
		label: "twitter",
		href: "https://x.com/almostJohn1",
	},
	{
		label: "github",
		href: "https://github.com/almostJohn",
	},
];

function formatSlug(text: string) {
	return text
		.split("-")
		.map((word) => word.charAt(0).toUpperCase() + word.slice(1))
		.join(" ");
}

export function Nav() {
	const pathname = usePathname();

	const slug = pathname.split("/").filter(Boolean).pop();

	return (
		<nav className="flex items-center gap-x-2 text-sm font-medium">
			<Link href="/" className="underline underline-offset-4">
				almostJohn
			</Link>
			/
			{slug ? (
				<span aria-current="page" title={formatSlug(slug)} className="truncate">
					{truncate(formatSlug(slug), 28)}
				</span>
			) : (
				links.map((link, index) => (
					<span key={link.href} className="contents">
						{index > 0 && "/"}
						<a
							href={link.href}
							rel="noopener noreferrer"
							target="_blank"
							className="underline underline-offset-4"
						>
							{link.label}
						</a>
					</span>
				))
			)}
		</nav>
	);
}

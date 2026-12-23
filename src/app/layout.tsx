import { siteConfig } from "@/config/site";
import "@/styles/globals.css";
import type { Metadata } from "next";
import type { PropsWithChildren } from "react";
import { Nav } from "@/components/Nav";
import { cn } from "@/util/cn";
import { fontSans } from "@/util/fonts";

export const metadata: Metadata = {
	title: siteConfig.title,
	description: siteConfig.description,
	applicationName: siteConfig.name,

	appleWebApp: {
		title: siteConfig.name,
	},

	metadataBase: new URL(siteConfig.url),

	keywords: [
		"personal-website",
		"almostjohn",
		"john gale garcia",
		"full stack web dev",
	],
	authors: [{ name: siteConfig.creator, url: siteConfig.url }],

	openGraph: {
		siteName: siteConfig.name,
		type: "website",
		title: siteConfig.title,
		description: siteConfig.description,
	},

	twitter: {
		card: "summary_large_image",
		title: siteConfig.title,
		description: siteConfig.description,
		creator: siteConfig.creator,
	},

	creator: siteConfig.creator,
};

export default function RootLayout({ children }: PropsWithChildren) {
	return (
		<html lang="en" suppressHydrationWarning>
			<body
				className={cn(
					"bg-neutral-900 text-neutral-100 antialiased",
					fontSans.className,
				)}
			>
				<div className="relative flex min-h-svh flex-col">
					<div className="mx-auto mt-8 w-full max-w-2xl p-6 sm:mt-10 sm:p-8">
						<div className="flex flex-col gap-6 sm:gap-8">
							<Nav />
							{children}
						</div>
					</div>
				</div>
			</body>
		</html>
	);
}

import { ArrowUpRight } from "lucide-react";

type Project = {
	title: string;
	href?: string;
	description: string;
	techStack: string[];
};

const projects: Project[] = [
	{
		title: "tsconfig-web",
		href: "https://app-tsconfig.vercel.app",
		description:
			"Generate clean, opinionated tsconfig.json setups for modern TypeScript projects.",
		techStack: ["next.js", "react", "tailwindcss", "typescript"],
	},
	{
		title: "servant-advertising-web",
		description:
			"System ERP Admin for servant advertising graphic and printing design shop.",
		techStack: [
			"next.js",
			"react",
			"tailwindcss",
			"postgresql",
			"neon",
			"drizzle-orm",
			"typescript",
		],
	},
	{
		title: "app-workspace-web",
		description:
			"A workspace system admin app built with Next.js, TypeScript and Tailwind CSS.",
		techStack: [
			"next.js",
			"react",
			"tailwindcss",
			"postgresql",
			"neon",
			"drizzle-orm",
			"typescript",
		],
	},
	{
		title: "servant-projects-web",
		description:
			"Servant projects web system for basically tracking work progress.",
		techStack: [
			"next.js",
			"react",
			"tailwindcss",
			"postgresql",
			"neon",
			"drizzle-orm",
			"typescript",
		],
	},
	{
		title: "servant-ads-landing",
		href: "https://servantadvertising.com",
		description: "Servant Advertising landing page.",
		techStack: ["next.js", "react", "tailwindcss", "resend", "typescript"],
	},
	{
		title: "online-invitation-web",
		description: "Online web invitation for birthday debut.",
		techStack: ["react", "vite", "tailwindcss", "typescript"],
	},
];

export function Projects() {
	return (
		<div className="flex flex-col divide-y divide-neutral-800 before:border-t before:border-neutral-800 last:border-b last:border-neutral-800">
			{projects.map((project) => {
				if (!project.href) {
					return (
						<div
							key={project.title}
							className="flex items-center justify-between py-3"
						>
							<div className="flex min-w-0 flex-col gap-1">
								<div className="flex items-center gap-2">
									<p className="text-sm font-medium">{project.title}</p>
									<div className="inline-flex items-center justify-center bg-neutral-800 px-2 py-0.5 text-xs font-medium whitespace-nowrap">
										Private
									</div>
								</div>
								<p className="text-sm leading-relaxed text-neutral-400">
									{project.description}
								</p>
								<div className="flex flex-wrap items-center gap-2">
									{project.techStack.map((stack) => (
										<span
											key={stack}
											className="inline-flex items-center justify-center bg-neutral-800 px-2 py-0.5 font-mono text-xs font-medium"
										>
											{stack}
										</span>
									))}
								</div>
							</div>
						</div>
					);
				}

				return (
					<a
						key={project.title}
						href={project.href}
						rel="noopener noreferrer"
						target="_blank"
						className="group flex items-center justify-between py-3"
					>
						<div className="flex min-w-0 flex-col gap-1">
							<p className="text-sm font-medium">{project.title}</p>
							<p className="text-sm leading-relaxed text-neutral-400">
								{project.description}
							</p>
							<div className="flex flex-wrap items-center gap-2">
								{project.techStack.map((stack) => (
									<span
										key={stack}
										className="inline-flex items-center justify-center bg-neutral-800 px-2 py-0.5 font-mono text-xs font-medium"
									>
										{stack}
									</span>
								))}
							</div>
						</div>
						<div className="mr-4">
							<ArrowUpRight className="size-4 shrink-0 opacity-0 transition-opacity group-hover:opacity-100" />
						</div>
					</a>
				);
			})}
		</div>
	);
}

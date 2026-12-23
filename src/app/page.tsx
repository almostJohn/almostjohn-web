import { JournalListWrapper } from "@/components/JournalListWrapper";
import { Projects } from "@/components/Projects";

export default function HomePage() {
	return (
		<>
			<div className="mt-6 grid gap-2">
				<p className="text-sm font-medium">Bio</p>
				<span className="w-full border-t border-neutral-800" />
				<p className="mt-2 text-sm leading-relaxed text-pretty">
					I'm a 26 year old software engineer based in the Philippines. I love
					building things and solving problems. I enjoy language design and web
					development. I mostly use{" "}
					<a
						href="https://nextjs.org"
						rel="noopener noreferrer"
						target="_blank"
						className="font-medium underline underline-offset-4"
					>
						Next.js
					</a>
					, a full-stack framework for the web that built on top{" "}
					<a
						href="https://react.dev"
						rel="noopener noreferrer"
						target="_blank"
						className="font-medium underline underline-offset-4"
					>
						React
					</a>
					.
				</p>
				<p className="mt-2 text-sm leading-relaxed text-pretty">
					Curious how I build? Peek at my code on{" "}
					<a
						href="https://github.com/almostJohn"
						rel="noopener noreferrer"
						target="_blank"
						className="font-medium underline underline-offset-4"
					>
						GitHub
					</a>
					, or{" "}
					<a
						href="mailto:garcia.johngale@gmail.com"
						rel="noopener noreferrer"
						target="_blank"
						className="font-medium underline underline-offset-4"
					>
						email
					</a>{" "}
					me if you'd rather just talk.
				</p>
				<p className="mt-2 text-sm leading-relaxed text-pretty">
					If you like what I build, you can support me through{" "}
					<a
						href="https://github.com/sponsors/almostJohn"
						rel="noopener noreferrer"
						target="_blank"
						className="font-medium underline underline-offset-4"
					>
						GitHub Sponsors
					</a>
					.
				</p>
			</div>
			<div className="mt-4 grid gap-3">
				<p className="text-xl font-bold sm:text-2xl">Journals</p>
				<JournalListWrapper />
			</div>
			<div className="mt-4 grid gap-3">
				<p className="text-xl font-bold sm:text-2xl">Projects</p>
				<Projects />
			</div>
		</>
	);
}

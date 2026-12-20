const tailwindCodeSnippet = `<div class="flex items-center justify-center">
  <p class="text-center">Hello, World!</p>
</div>`;

const rawCSSCodeSnippetOne = `<div class="container">
  <p>Hello, World!</p>
</div>`;

const stylesheetSnippet = `.container {
  display: flex;
  align-items: center;
  justify-content: center;
}

.container p {
  text-align: center;
}
`;

export function BeyondDiscordBots() {
	return (
		<article className="flex flex-col gap-6">
			<section className="flex flex-col gap-4">
				<h2 className="text-xl font-semibold">A New Direction</h2>
				<p className="text-sm leading-relaxed text-pretty">
					My interest in programming didn't stop at building Discord bots.
				</p>
				<p className="text-sm leading-relaxed text-pretty">
					After creating my first moderation bot, I spent quite some time
					experimenting with different moderation features. I tried different
					ways to automate tasks in my own Discord server, and honestly, there
					was something incredibly satisfying about seeing everything work
					automatically, especially logging and moderation.
				</p>
				<p className="text-sm leading-relaxed text-pretty">
					I continued doing this for roughly two months until I started noticing
					something that would eventually lead me in a completely different
					direction.
				</p>
				<p className="text-sm leading-relaxed text-pretty">
					It wasn't until I started seeing Discord bots with their own
					dashboards that I realized programming could be much more than
					building bots. These dashboards made me curious about how people were
					creating their own websites and web applications.
				</p>
				<p className="text-sm leading-relaxed text-pretty">
					At that time, I didn't know how to build a website or a web
					application. Seeing what other developers were creating made me feel a
					little insecure about my own skills. But instead of staying where I
					was comfortable, I decided to explore something new: web development.
				</p>
				<p className="text-sm leading-relaxed text-pretty">
					When I first started learning web development, I jumped straight into
					React. However, I quickly became confused by its different syntax,
					especially since I didn't have a solid understanding of HTML and CSS
					yet.
				</p>
				<p className="text-sm leading-relaxed text-pretty">
					So I took a step back and started learning the fundamentals of HTML. I
					learned about HTML elements and how they are structured, including
					parent elements, child elements, and nested elements. Understanding
					how these elements form a document tree helped me become more
					comfortable with how websites are built.
				</p>
				<p className="text-sm leading-relaxed text-pretty">Then came CSS.</p>
				<p className="text-sm leading-relaxed text-pretty">
					To be honest, writing raw CSS wasn't something I particularly enjoyed.
					I eventually discovered Tailwind CSS, and it completely changed how I
					approached styling websites.
				</p>
				<p className="text-sm leading-relaxed text-pretty">
					One of the things that amazed me about Tailwind CSS was how simple it
					made writing styles. For example, something as common as centering an
					element could be expressed with just three utility classes:
				</p>
				<p className="text-sm font-bold">Tailwind CSS</p>
				<div className="inline-flex items-center rounded-md border border-neutral-700 bg-neutral-800 p-2 font-mono text-sm font-medium whitespace-pre-wrap">
					{tailwindCodeSnippet}
				</div>
				<p className="text-sm leading-relaxed text-pretty">
					Compared to traditional CSS:
				</p>
				<p className="text-sm font-bold">Traditional CSS</p>
				<div className="inline-flex items-center rounded-md border border-neutral-700 bg-neutral-800 p-2 font-mono text-sm font-medium whitespace-pre-wrap">
					{rawCSSCodeSnippetOne}
				</div>
				<div className="inline-flex items-center rounded-md border border-neutral-700 bg-neutral-800 p-2 font-mono text-sm font-medium whitespace-pre-wrap">
					{stylesheetSnippet}
				</div>
				<p className="text-sm leading-relaxed text-pretty">
					Both achieve the same result, but I loved how Tailwind allowed me to
					write those styles directly inside the HTML using simple utility
					classes.
				</p>
				<p className="text-sm leading-relaxed text-pretty">
					Instead of switching between HTML and a separate CSS file just to
					style an element, I could describe its layout right where I was
					building it. That simplicity was something I genuinely enjoyed.
				</p>
				<p className="text-sm leading-relaxed text-pretty">
					During that time, I frequently used the Tailwind CSS CDN while
					experimenting and building small website layouts. After countless
					attempts at building websites and experimenting with different utility
					classes, Tailwind CSS gradually became second nature to me. It's one
					of the reasons why I grew to love it more than writing raw CSS.
				</p>
				<p className="text-sm leading-relaxed text-pretty">
					Once I became comfortable with HTML and Tailwind CSS, I returned to
					React, this time using TypeScript.
				</p>
				<p className="text-sm leading-relaxed text-pretty">
					I had actually switched to TypeScript before I even started exploring
					web development, so combining it with React felt like a natural next
					step.
				</p>
				<p className="text-sm leading-relaxed text-pretty">
					For me, building websites with React was one of the best ways to learn
					web development because I could apply the programming language I was
					already familiar with to something entirely new.
				</p>
				<p className="text-sm leading-relaxed text-pretty">
					My first actual website project was my own portfolio.
				</p>
				<p className="text-sm leading-relaxed text-pretty">
					I built it using Next.js, React, Tailwind CSS, and TypeScript. It was
					nothing particularly complicated at first, just a basic website, but
					it gave me an opportunity to apply everything I had been learning.
				</p>
				<p className="text-sm leading-relaxed text-pretty">
					As I became more comfortable with Next.js, I found myself wanting to
					improve my portfolio almost every day. I kept updating its design,
					experimenting with different layouts, and finding ways to make it look
					better.
				</p>
				<p className="text-sm leading-relaxed text-pretty">
					That habit hasn't really stopped even now.
				</p>
				<p className="text-sm leading-relaxed text-pretty">
					Looking back, discovering web development opened up an entirely new
					side of programming for me. What started with automating tasks in
					Discord eventually led me to building websites and web applications.
				</p>
				<p className="text-sm leading-relaxed text-pretty">
					And I was only getting started.
				</p>
			</section>
		</article>
	);
}

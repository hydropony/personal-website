export default function Home() {
  return (
    <div className="bg-zinc-50 dark:bg-black">
      <div className="mx-auto w-full max-w-5xl px-4 py-16 sm:px-6 sm:py-24">
        <section className="grid gap-10 md:grid-cols-[1.1fr_0.9fr] md:items-start">
          <div className="space-y-6">
            <p className="inline-flex w-fit items-center rounded-full border border-black/10 bg-white px-3 py-1 text-sm text-zinc-700 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300">
              CS senior · Robotics · Software
            </p>
            <h1 className="text-4xl font-semibold tracking-tight text-black dark:text-white sm:text-5xl">
              Building software that meets hardware in the real world.
            </h1>
            <p className="max-w-prose text-lg leading-8 text-zinc-700 dark:text-zinc-300">
              I’m a final-year computer science student who loves robotics,
              embedded systems, and full-stack engineering. This site is where I
              share my projects, hobbies, and a place to send me anonymous
              messages.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href="/projects"
                className="inline-flex h-11 items-center justify-center rounded-full bg-black px-5 text-sm font-semibold text-white transition hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
              >
                View projects
              </a>
              <a
                href="/contact"
                className="inline-flex h-11 items-center justify-center rounded-full border border-black/15 bg-white px-5 text-sm font-semibold text-black transition hover:bg-zinc-100 dark:border-white/15 dark:bg-black dark:text-white dark:hover:bg-white/10"
              >
                Contact + anonymous inbox
              </a>
            </div>
          </div>

          <div className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/5">
            <h2 className="text-base font-semibold text-black dark:text-white">
              Quick highlights
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-zinc-700 dark:text-zinc-300">
              <li className="flex gap-2">
                <span className="mt-0.5 h-2 w-2 rounded-full bg-zinc-900 dark:bg-white" />
                Robotics: controls, perception, and mechatronics prototypes
              </li>
              <li className="flex gap-2">
                <span className="mt-0.5 h-2 w-2 rounded-full bg-zinc-900 dark:bg-white" />
                Software: TypeScript, Python, C/C++, APIs, UI, tooling
              </li>
              <li className="flex gap-2">
                <span className="mt-0.5 h-2 w-2 rounded-full bg-zinc-900 dark:bg-white" />
                Open to: internships / graduate roles / collaborations
              </li>
            </ul>
          </div>
        </section>

        <section className="mt-16 grid gap-6 md:grid-cols-3">
          <a
            href="/projects"
            className="rounded-3xl border border-black/10 bg-white p-6 transition hover:-translate-y-0.5 hover:shadow-md dark:border-white/10 dark:bg-white/5"
          >
            <h3 className="text-base font-semibold text-black dark:text-white">
              Portfolio
            </h3>
            <p className="mt-2 text-sm leading-6 text-zinc-700 dark:text-zinc-300">
              Selected projects with write-ups, screenshots, and links.
            </p>
          </a>
          <a
            href="/hobbies"
            className="rounded-3xl border border-black/10 bg-white p-6 transition hover:-translate-y-0.5 hover:shadow-md dark:border-white/10 dark:bg-white/5"
          >
            <h3 className="text-base font-semibold text-black dark:text-white">
              Hobbies
            </h3>
            <p className="mt-2 text-sm leading-6 text-zinc-700 dark:text-zinc-300">
              Robotics builds, tinkering, and the stuff I learn for fun.
            </p>
          </a>
          <a
            href="/contact"
            className="rounded-3xl border border-black/10 bg-white p-6 transition hover:-translate-y-0.5 hover:shadow-md dark:border-white/10 dark:bg-white/5"
          >
            <h3 className="text-base font-semibold text-black dark:text-white">
              Contact
            </h3>
            <p className="mt-2 text-sm leading-6 text-zinc-700 dark:text-zinc-300">
              Social links + an anonymous message form.
            </p>
          </a>
        </section>
      </div>
    </div>
  );
}

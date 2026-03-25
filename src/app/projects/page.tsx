import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects",
};

export default function ProjectsPage() {
  return (
    <div className="bg-zinc-50 dark:bg-black">
      <div className="mx-auto w-full max-w-5xl px-4 py-14 sm:px-6 sm:py-20">
        <h1 className="text-3xl font-semibold tracking-tight text-black dark:text-white">
          Projects
        </h1>
        <p className="mt-3 max-w-prose text-base leading-7 text-zinc-700 dark:text-zinc-300">
          A few selected projects. Next up we’ll wire this to content files so
          you can add new projects by dropping a file in a folder.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {[
            {
              title: "Robotics project (example)",
              description:
                "Control + perception prototype. Replace with your real project.",
              tags: ["Robotics", "Controls", "Python/C++"],
            },
            {
              title: "Full-stack app (example)",
              description:
                "A web app with an API and a clean UI. Replace with your real project.",
              tags: ["Next.js", "TypeScript", "Postgres"],
            },
          ].map((p) => (
            <div
              key={p.title}
              className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/5"
            >
              <h2 className="text-base font-semibold text-black dark:text-white">
                {p.title}
              </h2>
              <p className="mt-2 text-sm leading-6 text-zinc-700 dark:text-zinc-300">
                {p.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-black/10 bg-zinc-50 px-2.5 py-1 text-xs text-zinc-700 dark:border-white/10 dark:bg-black/40 dark:text-zinc-300"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}


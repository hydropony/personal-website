import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hobbies",
};

export default function HobbiesPage() {
  return (
    <div className="bg-zinc-50 dark:bg-black">
      <div className="mx-auto w-full max-w-5xl px-4 py-14 sm:px-6 sm:py-20">
        <h1 className="text-3xl font-semibold tracking-tight text-black dark:text-white">
          Hobbies
        </h1>
        <p className="mt-3 max-w-prose text-base leading-7 text-zinc-700 dark:text-zinc-300">
          Robotics is the big one. I like building things that move, sense, and
          learn—and documenting the process.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/5">
            <h2 className="text-base font-semibold text-black dark:text-white">
              Robotics builds
            </h2>
            <ul className="mt-4 space-y-2 text-sm leading-6 text-zinc-700 dark:text-zinc-300">
              <li>- Microcontroller + sensors projects</li>
              <li>- Motor control, PID tuning, and kinematics experiments</li>
              <li>- Computer vision / perception prototypes</li>
            </ul>
          </div>

          <div className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/5">
            <h2 className="text-base font-semibold text-black dark:text-white">
              Other interests
            </h2>
            <ul className="mt-4 space-y-2 text-sm leading-6 text-zinc-700 dark:text-zinc-300">
              <li>- Reading tech papers and building small demos</li>
              <li>- Hackathons and team projects</li>
              <li>- (Add yours) Music, sports, photography, etc.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}


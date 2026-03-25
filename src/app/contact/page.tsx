import type { Metadata } from "next";
import { AnonymousMessageForm } from "@/components/AnonymousMessageForm";

export const metadata: Metadata = {
  title: "Contact",
};

export default function ContactPage() {
  return (
    <div className="bg-zinc-50 dark:bg-black">
      <div className="mx-auto w-full max-w-5xl px-4 py-14 sm:px-6 sm:py-20">
        <h1 className="text-3xl font-semibold tracking-tight text-black dark:text-white">
          Contact
        </h1>
        <p className="mt-3 max-w-prose text-base leading-7 text-zinc-700 dark:text-zinc-300">
          Find me online, or send an anonymous message below.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/5">
            <h2 className="text-base font-semibold text-black dark:text-white">
              Social
            </h2>
            <ul className="mt-4 space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
              <li>
                <a className="underline underline-offset-4" href="#">
                  GitHub
                </a>
              </li>
              <li>
                <a className="underline underline-offset-4" href="#">
                  LinkedIn
                </a>
              </li>
              <li>
                <a className="underline underline-offset-4" href="#">
                  X / Twitter
                </a>
              </li>
            </ul>
            <p className="mt-6 text-sm text-zinc-600 dark:text-zinc-400">
              Replace these links with your actual profiles.
            </p>
          </div>

          <div className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/5">
            <h2 className="text-base font-semibold text-black dark:text-white">
              Anonymous message
            </h2>
            <p className="mt-2 text-sm leading-6 text-zinc-700 dark:text-zinc-300">
              Keep it respectful. Spam and harassment will be ignored.
            </p>
            <div className="mt-4">
              <AnonymousMessageForm />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


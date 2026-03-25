import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Inbox",
};

export default function InboxPage() {
  return (
    <div className="bg-zinc-50 dark:bg-black">
      <div className="mx-auto w-full max-w-5xl px-4 py-14 sm:px-6 sm:py-20">
        <h1 className="text-3xl font-semibold tracking-tight text-black dark:text-white">
          Inbox
        </h1>
        <p className="mt-3 max-w-prose text-base leading-7 text-zinc-700 dark:text-zinc-300">
          This page will become your private inbox (protected). Next we’ll wire
          it to Supabase and add actions like read/archive/delete.
        </p>
      </div>
    </div>
  );
}


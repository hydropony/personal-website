"use client";

import { useState, useTransition } from "react";

export function AnonymousMessageForm() {
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );
  const [pending, startTransition] = useTransition();

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");

    startTransition(async () => {
      try {
        const res = await fetch("/api/messages", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ message }),
        });

        if (!res.ok) throw new Error("Request failed");

        setMessage("");
        setStatus("sent");
      } catch {
        setStatus("error");
      }
    });
  }

  const disabled = pending || status === "sending";

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        rows={5}
        placeholder="Write your message…"
        className="w-full resize-y rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm text-black shadow-sm outline-none focus:border-black/30 dark:border-white/10 dark:bg-black dark:text-white dark:focus:border-white/30"
      />
      <button
        type="submit"
        disabled={disabled || message.trim().length === 0}
        className="inline-flex h-10 items-center justify-center rounded-full bg-black px-5 text-sm font-semibold text-white transition enabled:hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-white dark:text-black dark:enabled:hover:bg-zinc-200"
      >
        {disabled ? "Sending…" : "Send anonymously"}
      </button>

      {status === "sent" ? (
        <p className="text-sm text-zinc-700 dark:text-zinc-300">
          Sent. Thank you.
        </p>
      ) : null}
      {status === "error" ? (
        <p className="text-sm text-red-600 dark:text-red-400">
          Something went wrong. Please try again.
        </p>
      ) : null}
    </form>
  );
}


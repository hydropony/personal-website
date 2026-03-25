"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/projects", label: "Projects" },
  { href: "/hobbies", label: "Hobbies" },
  { href: "/contact", label: "Contact" },
  { href: "/inbox", label: "Inbox" },
] as const;

export function Nav() {
  const pathname = usePathname();

  return (
    <nav className="flex items-center gap-1">
      {links.map((l) => {
        const active = pathname === l.href;
        return (
          <Link
            key={l.href}
            href={l.href}
            className={[
              "rounded-full px-3 py-1.5 text-sm font-medium transition",
              "text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950",
              "dark:text-zinc-300 dark:hover:bg-white/10 dark:hover:text-white",
              active
                ? "bg-zinc-100 text-zinc-950 dark:bg-white/10 dark:text-white"
                : "",
            ].join(" ")}
          >
            {l.label}
          </Link>
        );
      })}
    </nav>
  );
}


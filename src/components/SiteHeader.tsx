import Link from "next/link";
import { Nav } from "@/components/Nav";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-black/10 bg-white/80 backdrop-blur dark:border-white/10 dark:bg-black/70">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-6 px-4 py-3 sm:px-6">
        <Link
          href="/"
          className="font-semibold tracking-tight text-black dark:text-white"
        >
          Your Name
        </Link>
        <Nav />
      </div>
    </header>
  );
}


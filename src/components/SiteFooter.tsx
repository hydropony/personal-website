export function SiteFooter() {
  return (
    <footer className="border-t border-black/10 bg-white dark:border-white/10 dark:bg-black">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-2 px-4 py-10 text-sm text-zinc-600 dark:text-zinc-400 sm:px-6">
        <p>
          Built with Next.js · Deployed on Vercel · Messages stored in Supabase
        </p>
        <p>
          © {new Date().getFullYear()} Your Name. All rights reserved.
        </p>
      </div>
    </footer>
  );
}


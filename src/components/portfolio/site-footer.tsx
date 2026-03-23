export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 px-4 py-4 sm:px-6">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-2 text-xs text-zinc-400 sm:flex-row">
        <p>© {new Date().getFullYear()} Your Name. Crafted with precision.</p>
        <p>Next.js • Tailwind • Framer Motion • React Three Fiber</p>
      </div>
    </footer>
  );
}

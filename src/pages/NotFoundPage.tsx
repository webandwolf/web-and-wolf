import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[var(--paper)] px-5 text-center text-[var(--ink)]">
      <p className="eyebrow">Page not found</p>
      <h1 className="mt-8 max-w-3xl font-display text-[clamp(4rem,10vw,9rem)] leading-[0.82] tracking-[-0.055em]">
        This page is still taking shape.
      </h1>
      <Link className="mt-10 border border-[var(--ink)] px-6 py-4 text-xs font-semibold uppercase tracking-[0.08em]" to="/">
        Return home
      </Link>
    </main>
  );
}

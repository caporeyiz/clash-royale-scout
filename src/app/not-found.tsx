import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";

export default function NotFound() {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main className="mx-auto max-w-7xl px-6 py-24 text-center">
        <div className="font-mono text-6xl text-accent-cyan text-glow-cyan">
          404
        </div>
        <p className="mt-3 text-sm text-text-secondary">
          No scouting report found for that tag.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex rounded-lg bg-accent-cyan px-4 py-2 text-sm font-semibold text-bg-base shadow-glow hover:bg-accent-cyan/90"
        >
          Back to roster
        </Link>
      </main>
    </div>
  );
}

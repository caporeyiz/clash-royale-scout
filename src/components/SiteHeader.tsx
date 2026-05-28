import Link from "next/link";
import { Crosshair, Github } from "lucide-react";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-border-subtle/70 bg-bg-base/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-accent-cyan/10 text-accent-cyan shadow-glow">
            <Crosshair size={16} />
          </span>
          <div className="flex items-baseline gap-2">
            <span className="text-sm font-bold tracking-tight text-text-primary">
              CR<span className="text-accent-cyan">Scout</span>
            </span>
            <span className="rounded-md border border-border-subtle bg-bg-elevated px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-text-muted">
              MVP · v0.1
            </span>
          </div>
        </Link>
        <nav className="flex items-center gap-5 text-xs text-text-secondary">
          <Link href="/" className="hover:text-text-primary">
            Roster
          </Link>
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 hover:text-text-primary"
          >
            <Github size={13} />
            GitHub
          </a>
        </nav>
      </div>
    </header>
  );
}

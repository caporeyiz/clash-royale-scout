import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { ConfidenceBadge } from "@/components/ui/ConfidenceBadge";
import { ProbabilityBar } from "@/components/ui/ProbabilityBar";
import { listReports } from "@/lib/mockData";
import {
  Crosshair,
  Database,
  Sigma,
  Shield,
  Activity,
  ArrowRight,
} from "lucide-react";
import { formatPct } from "@/lib/utils";

export default function Home() {
  const roster = listReports();

  return (
    <div className="min-h-screen">
      <SiteHeader />

      <main className="mx-auto max-w-7xl px-6 py-10">
        {/* HERO */}
        <section className="relative overflow-hidden rounded-2xl border border-border-subtle bg-gradient-to-br from-bg-panel via-bg-card to-bg-base p-8 md:p-12">
          <div className="absolute inset-0 bg-grid-faint [background-size:32px_32px] opacity-30" />
          <div className="absolute -top-32 right-0 h-64 w-64 rounded-full bg-accent-cyan/10 blur-3xl" />
          <div className="absolute -bottom-32 left-0 h-64 w-64 rounded-full bg-accent-purple/10 blur-3xl" />
          <div className="relative">
            <Badge variant="cyan" className="mb-4">
              <Activity size={11} />
              <span>Live · Engine v0.1</span>
            </Badge>
            <h1 className="max-w-3xl text-4xl font-bold leading-[1.05] tracking-tight text-text-primary md:text-5xl">
              What is your opponent most likely to play next,{" "}
              <span className="text-glow-cyan text-accent-cyan">
                and what should you bring against it?
              </span>
            </h1>
            <p className="mt-4 max-w-2xl text-sm text-text-secondary md:text-base">
              A professional Clash Royale opponent-prep platform. The
              probability engine fuses recent usage, tournament history,
              matchup context, comfort picks, meta drift, balance patches and
              format effects into a single deck distribution — then the counter
              engine picks the deck with the best expected value across it.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href={`/scout/${roster[0].tag}`}
                className="group inline-flex items-center gap-2 rounded-lg bg-accent-cyan px-4 py-2.5 text-sm font-semibold text-bg-base shadow-glow transition hover:bg-accent-cyan/90"
              >
                Open a sample scouting report
                <ArrowRight
                  size={14}
                  className="transition group-hover:translate-x-0.5"
                />
              </Link>
              <a
                href="#roster"
                className="inline-flex items-center gap-2 rounded-lg border border-border-strong bg-bg-elevated px-4 py-2.5 text-sm font-semibold text-text-primary hover:bg-bg-card"
              >
                Browse the demo roster
              </a>
            </div>

            {/* Pillars */}
            <div className="mt-10 grid gap-4 md:grid-cols-4">
              <Pillar
                icon={<Database size={14} />}
                title="Ingestion"
                blurb="RoyaleAPI · CR API · tournament feeds · battle logs"
              />
              <Pillar
                icon={<Sigma size={14} />}
                title="Probability engine"
                blurb="P(A|p,m,f) = softmax of weighted signals · entropy-derived confidence"
              />
              <Pillar
                icon={<Crosshair size={14} />}
                title="Counter engine"
                blurb="EWR + min/max/stdev across the credible-threats set"
              />
              <Pillar
                icon={<Shield size={14} />}
                title="Meta engine"
                blurb="Patch impact · trend z-score · nightly α auto-reweight"
              />
            </div>
          </div>
        </section>

        {/* ROSTER */}
        <section id="roster" className="mt-12">
          <div className="mb-5 flex items-end justify-between">
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-text-muted">
                Demo roster
              </div>
              <h2 className="text-xl font-semibold text-text-primary">
                Seeded scouting reports
              </h2>
            </div>
            <span className="font-mono text-xs text-text-muted">
              {roster.length} players · engine output mocked
            </span>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {roster.map((r) => (
              <Link key={r.tag} href={`/scout/${r.tag}`} className="group">
                <Card className="h-full transition hover:border-accent-cyan/40 hover:bg-bg-elevated/60">
                  <CardHeader
                    title={r.name}
                    subtitle={
                      <span>
                        {r.team ?? "Independent"} · {r.region} · {r.format}
                      </span>
                    }
                    right={
                      <ConfidenceBadge
                        band={r.confidenceBand}
                        value={r.confidence}
                      />
                    }
                    icon={
                      <span
                        className="flex h-full w-full items-center justify-center rounded-md font-bold"
                        style={{
                          background: `${r.avatarColor}22`,
                          color: r.avatarColor,
                        }}
                      >
                        {r.name.slice(0, 1)}
                      </span>
                    }
                  />
                  <CardBody className="space-y-3">
                    <div>
                      <div className="mb-1.5 flex items-baseline justify-between">
                        <span className="text-sm font-semibold text-text-primary">
                          {r.topArchetype}
                        </span>
                        <span className="font-mono text-sm text-accent-cyan">
                          {formatPct(r.topP, 1)}
                        </span>
                      </div>
                      <ProbabilityBar value={r.topP} tone="cyan" />
                      <div className="mt-1 text-[10px] text-text-muted">
                        Top archetype probability
                      </div>
                    </div>
                    <div className="flex items-center justify-between border-t border-border-subtle/60 pt-3 text-xs">
                      <span className="font-mono text-text-muted">
                        {r.tag}
                      </span>
                      <span className="flex items-center gap-1 text-accent-cyan group-hover:gap-2 transition-all">
                        Open report <ArrowRight size={12} />
                      </span>
                    </div>
                  </CardBody>
                </Card>
              </Link>
            ))}
          </div>
        </section>

        <footer className="mt-16 border-t border-border-subtle/60 pt-6 pb-10 text-[11px] text-text-muted">
          <p>
            Engine output in this MVP is mocked but conforms to the production
            schema. Swap{" "}
            <code className="rounded bg-bg-elevated px-1 py-0.5 font-mono text-[10px] text-text-secondary">
              src/lib/mockData.ts
            </code>{" "}
            for a live client to ship.
          </p>
        </footer>
      </main>
    </div>
  );
}

function Pillar({
  icon,
  title,
  blurb,
}: {
  icon: React.ReactNode;
  title: string;
  blurb: string;
}) {
  return (
    <div className="rounded-xl border border-border-subtle bg-bg-card/60 p-4">
      <div className="flex items-center gap-2">
        <span className="flex h-7 w-7 items-center justify-center rounded-md bg-accent-cyan/10 text-accent-cyan">
          {icon}
        </span>
        <span className="text-sm font-semibold text-text-primary">{title}</span>
      </div>
      <p className="mt-2 text-[11px] leading-relaxed text-text-muted">{blurb}</p>
    </div>
  );
}

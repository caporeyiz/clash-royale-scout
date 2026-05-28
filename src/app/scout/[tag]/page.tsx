import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/SiteHeader";
import { PlayerHeader } from "@/components/PlayerHeader";
import { ArchetypeProbabilityList } from "@/components/ArchetypeProbabilityList";
import { CounterRecommendations } from "@/components/CounterRecommendations";
import { SignalWeights } from "@/components/SignalWeights";
import { RiskPanel } from "@/components/RiskPanel";
import { PrepNotes } from "@/components/PrepNotes";
import { PatchContext } from "@/components/PatchContext";
import { getReport, listReports } from "@/lib/mockData";
import { ArrowLeft } from "lucide-react";

export function generateStaticParams() {
  return listReports().map((r) => ({ tag: r.tag }));
}

export default async function ScoutPage({
  params,
}: {
  params: Promise<{ tag: string }>;
}) {
  const { tag } = await params;
  const report = getReport(tag);
  if (!report) notFound();

  return (
    <div className="min-h-screen">
      <SiteHeader />

      <main className="mx-auto max-w-7xl px-6 py-8">
        <Link
          href="/"
          className="mb-5 inline-flex items-center gap-1.5 text-xs text-text-muted hover:text-text-primary"
        >
          <ArrowLeft size={12} /> Back to roster
        </Link>

        <PlayerHeader report={report} />

        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            <ArchetypeProbabilityList predictions={report.predictions} />
            <CounterRecommendations counter={report.counter} />
            <PrepNotes notes={report.prepNotes} />
          </div>

          <div className="space-y-6">
            <SignalWeights weights={report.signalWeights} />
            <RiskPanel risks={report.risks} />
            <PatchContext patch={report.patchContext} />
          </div>
        </div>

        <footer className="mt-12 border-t border-border-subtle/60 pt-6 pb-10 text-[11px] text-text-muted">
          Every numeric field on this report traces back to the engine's frozen
          JSON payload. The AI narrative layer is permitted to interpret but
          never to invent statistics.
        </footer>
      </main>
    </div>
  );
}

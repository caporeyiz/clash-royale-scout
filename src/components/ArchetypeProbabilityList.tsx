import { Card, CardBody, CardHeader } from "./ui/Card";
import { ProbabilityBar } from "./ui/ProbabilityBar";
import { TrendChip } from "./ui/TrendChip";
import { Badge } from "./ui/Badge";
import { Target } from "lucide-react";
import type { ArchetypePrediction } from "@/lib/types";
import { formatPct } from "@/lib/utils";

export function ArchetypeProbabilityList({
  predictions,
}: {
  predictions: ArchetypePrediction[];
}) {
  return (
    <Card>
      <CardHeader
        icon={<Target size={16} />}
        title="Archetype Probabilities"
        subtitle="P(A | player, matchup, format) — softmax-normalized weighted sum of signals"
      />
      <CardBody className="space-y-4">
        {predictions.map((p, i) => {
          const tone = i === 0 ? "cyan" : i === 1 ? "purple" : "lime";
          return (
            <div key={p.archetype} className="space-y-2">
              <div className="flex items-baseline justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-semibold text-text-primary">
                    {p.archetype}
                  </span>
                  {p.identityCards.length > 0 && (
                    <span className="text-[11px] text-text-muted">
                      {p.identityCards.join(" + ")}
                    </span>
                  )}
                  <TrendChip trend={p.trend} />
                </div>
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-xs text-text-muted">
                    meta {formatPct(p.metaShare)}
                  </span>
                  <span className="font-mono text-lg font-semibold text-text-primary">
                    {formatPct(p.p, 1)}
                  </span>
                </div>
              </div>
              <ProbabilityBar value={p.p} benchmark={p.metaShare} tone={tone} />
              {p.evidence.length > 0 && (
                <ul className="ml-1 space-y-1 text-[11px] text-text-secondary">
                  {p.evidence.map((e) => (
                    <li key={e} className="flex gap-2">
                      <span className="text-text-muted">›</span>
                      <span>{e}</span>
                    </li>
                  ))}
                </ul>
              )}
              {i < predictions.length - 1 && (
                <div className="pt-1">
                  <div className="border-t border-border-subtle/60" />
                </div>
              )}
            </div>
          );
        })}
        <div className="mt-3 flex items-center gap-2 text-[10px] text-text-muted">
          <Badge>tick = meta share benchmark</Badge>
          <span>
            Bar tone = rank. Probabilities sum to 1.00 across all entries.
          </span>
        </div>
      </CardBody>
    </Card>
  );
}

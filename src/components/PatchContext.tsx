import { Card, CardBody, CardHeader } from "./ui/Card";
import { Zap } from "lucide-react";
import type { ScoutingReport } from "@/lib/types";
import { formatSignedPct } from "@/lib/utils";

export function PatchContext({
  patch,
}: {
  patch: ScoutingReport["patchContext"];
}) {
  return (
    <Card>
      <CardHeader
        icon={<Zap size={16} />}
        title="Patch Context"
        subtitle={`${patch.patchName} · ${patch.daysSince} d since release`}
      />
      <CardBody>
        <div className="space-y-2">
          {patch.keyDeltas.map((d) => {
            const positive = d.deltaPct >= 0;
            return (
              <div
                key={d.card}
                className="flex items-center justify-between rounded-md border border-border-subtle/60 bg-bg-elevated/40 px-3 py-2"
              >
                <span className="text-sm text-text-primary">{d.card}</span>
                <span
                  className={`font-mono text-sm font-semibold ${
                    positive ? "text-signal-high" : "text-signal-low"
                  }`}
                >
                  {formatSignedPct(d.deltaPct, 0)}
                </span>
              </div>
            );
          })}
        </div>
        <p className="mt-3 text-[11px] text-text-muted">
          Δ = post-patch / pre-patch usage share (14 d windows). Feeds α_patch.
        </p>
      </CardBody>
    </Card>
  );
}

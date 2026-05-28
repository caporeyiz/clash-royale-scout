import { Card, CardBody, CardHeader } from "./ui/Card";
import { ProbabilityBar } from "./ui/ProbabilityBar";
import { Sliders } from "lucide-react";
import type { SignalWeights as SignalWeightsT } from "@/lib/types";

const order: {
  key: keyof SignalWeightsT;
  label: string;
  blurb: string;
}[] = [
  { key: "recent", label: "Recent usage", blurb: "Last 30 matches, exp. time-decayed" },
  { key: "tournament", label: "Tournament", blurb: "High-stakes-only, 90 d window" },
  { key: "matchup", label: "Matchup", blurb: "Usage vs opponent archetype" },
  { key: "comfort", label: "Comfort", blurb: "All-time, log-smoothed" },
  { key: "meta", label: "Meta share", blurb: "Global pool at current tier" },
  { key: "patch", label: "Patch impact", blurb: "Post-patch card multipliers" },
  { key: "format", label: "Format", blurb: "Bo3 / Bo5 / Bo7 conditioning" },
];

export function SignalWeights({ weights }: { weights: SignalWeightsT }) {
  const max = Math.max(...order.map((o) => weights[o.key]));
  return (
    <Card>
      <CardHeader
        icon={<Sliders size={16} />}
        title="Signal Weights (α)"
        subtitle="Auto-tuned nightly by the Meta Engine. Σα = 1."
      />
      <CardBody className="space-y-3">
        {order.map((o) => {
          const v = weights[o.key];
          const isDominant = v === max;
          return (
            <div key={o.key} className="space-y-1">
              <div className="flex items-baseline justify-between">
                <div>
                  <span
                    className={`text-xs font-semibold ${
                      isDominant ? "text-accent-cyan" : "text-text-primary"
                    }`}
                  >
                    α_{o.key}
                  </span>
                  <span className="ml-2 text-[11px] text-text-muted">
                    {o.label} — {o.blurb}
                  </span>
                </div>
                <span className="font-mono text-xs text-text-secondary">
                  {v.toFixed(2)}
                </span>
              </div>
              <ProbabilityBar
                value={v}
                tone={isDominant ? "cyan" : "purple"}
              />
            </div>
          );
        })}
      </CardBody>
    </Card>
  );
}

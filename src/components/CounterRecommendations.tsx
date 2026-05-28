import { Card, CardBody, CardHeader } from "./ui/Card";
import { Stat } from "./ui/Stat";
import { DeckTile } from "./DeckTile";
import { Badge } from "./ui/Badge";
import { Shield, Rocket, Scale } from "lucide-react";
import type { CounterRecommendation, CounterPick } from "@/lib/types";
import { formatPct } from "@/lib/utils";

function PickColumn({
  label,
  description,
  icon,
  tone,
  pick,
}: {
  label: string;
  description: string;
  icon: React.ReactNode;
  tone: "high" | "purple" | "cyan";
  pick: CounterPick;
}) {
  const badge =
    tone === "high"
      ? "high"
      : tone === "purple"
        ? "purple"
        : "cyan";
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <span
          className={`flex h-7 w-7 items-center justify-center rounded-md ${
            tone === "high"
              ? "bg-signal-high/10 text-signal-high"
              : tone === "purple"
                ? "bg-accent-purple/10 text-accent-purple"
                : "bg-accent-cyan/10 text-accent-cyan"
          }`}
        >
          {icon}
        </span>
        <div>
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-text-primary">
              {label}
            </span>
            <Badge variant={badge}>
              EWR {formatPct(pick.ewr, 1)}
            </Badge>
          </div>
          <div className="text-[11px] text-text-muted">{description}</div>
        </div>
      </div>

      <DeckTile deck={pick.deck} />

      <div className="grid grid-cols-3 gap-3 rounded-lg border border-border-subtle bg-bg-elevated/40 px-3 py-3">
        <Stat
          label="Min WR"
          value={formatPct(pick.minWr, 0)}
          tone={pick.minWr >= 0.5 ? "high" : "mid"}
        />
        <Stat label="Max WR" value={formatPct(pick.maxWr, 0)} tone="cyan" />
        <Stat
          label="Stdev"
          value={pick.stdev.toFixed(2)}
          tone={pick.stdev < 0.06 ? "high" : pick.stdev < 0.1 ? "mid" : "low"}
        />
      </div>
    </div>
  );
}

export function CounterRecommendations({
  counter,
}: {
  counter: CounterRecommendation;
}) {
  return (
    <Card glow="cyan">
      <CardHeader
        icon={<Shield size={16} />}
        title="Counter Recommendations"
        subtitle="EWR = Σ P(D_opp) · WR(D_me vs D_opp). Risk metrics from the credible-threats subset (P ≥ 0.05)."
      />
      <CardBody>
        <div className="grid gap-6 lg:grid-cols-3">
          <PickColumn
            label="Safest"
            description="Argmax of worst-case win rate"
            icon={<Shield size={14} />}
            tone="high"
            pick={counter.safest}
          />
          <PickColumn
            label="Balanced"
            description="Max EWR penalized by stdev (Sharpe-like)"
            icon={<Scale size={14} />}
            tone="cyan"
            pick={counter.balanced}
          />
          <PickColumn
            label="High upside"
            description="Argmax of best-case win rate"
            icon={<Rocket size={14} />}
            tone="purple"
            pick={counter.upside}
          />
        </div>
      </CardBody>
    </Card>
  );
}

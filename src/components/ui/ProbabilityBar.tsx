import { cn } from "@/lib/utils";

interface Props {
  /** value in [0, 1] */
  value: number;
  /** value to compare against (e.g. meta share) — rendered as a tick */
  benchmark?: number;
  tone?: "cyan" | "purple" | "lime" | "high" | "mid" | "low";
  showLabel?: boolean;
}

const toneClass: Record<NonNullable<Props["tone"]>, string> = {
  cyan: "bg-accent-cyan",
  purple: "bg-accent-purple",
  lime: "bg-accent-lime",
  high: "bg-signal-high",
  mid: "bg-signal-mid",
  low: "bg-signal-low",
};

export function ProbabilityBar({
  value,
  benchmark,
  tone = "cyan",
  showLabel = false,
}: Props) {
  const pct = Math.min(1, Math.max(0, value)) * 100;
  return (
    <div className="relative h-2.5 w-full overflow-hidden rounded-full bg-bg-elevated">
      <div
        className={cn("h-full rounded-full transition-all", toneClass[tone])}
        style={{ width: `${pct}%` }}
      />
      {typeof benchmark === "number" && (
        <div
          className="pointer-events-none absolute top-0 h-full w-px bg-text-muted/60"
          style={{ left: `${Math.min(100, Math.max(0, benchmark * 100))}%` }}
          aria-label="benchmark"
        />
      )}
      {showLabel && (
        <span className="absolute inset-0 flex items-center justify-end pr-2 font-mono text-[10px] text-text-secondary">
          {pct.toFixed(0)}%
        </span>
      )}
    </div>
  );
}

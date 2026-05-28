import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export function Stat({
  label,
  value,
  hint,
  tone = "default",
  mono = true,
}: {
  label: string;
  value: ReactNode;
  hint?: ReactNode;
  tone?: "default" | "cyan" | "purple" | "high" | "mid" | "low";
  mono?: boolean;
}) {
  const toneClass = {
    default: "text-text-primary",
    cyan: "text-accent-cyan",
    purple: "text-accent-purple",
    high: "text-signal-high",
    mid: "text-signal-mid",
    low: "text-signal-low",
  }[tone];

  return (
    <div>
      <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-text-muted">
        {label}
      </div>
      <div
        className={cn(
          "mt-1 text-2xl font-semibold leading-none",
          mono && "font-mono",
          toneClass
        )}
      >
        {value}
      </div>
      {hint && (
        <div className="mt-1 text-[11px] text-text-muted">{hint}</div>
      )}
    </div>
  );
}

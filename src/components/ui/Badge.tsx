import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type Variant = "neutral" | "cyan" | "purple" | "lime" | "high" | "mid" | "low";

const styles: Record<Variant, string> = {
  neutral:
    "bg-bg-elevated text-text-secondary border-border-subtle",
  cyan: "bg-accent-cyan/10 text-accent-cyan border-accent-cyan/30",
  purple: "bg-accent-purple/10 text-accent-purple border-accent-purple/30",
  lime: "bg-accent-lime/10 text-accent-lime border-accent-lime/30",
  high: "bg-signal-high/10 text-signal-high border-signal-high/30",
  mid: "bg-signal-mid/10 text-signal-mid border-signal-mid/30",
  low: "bg-signal-low/10 text-signal-low border-signal-low/30",
};

export function Badge({
  children,
  variant = "neutral",
  className,
}: {
  children: ReactNode;
  variant?: Variant;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider",
        styles[variant],
        className
      )}
    >
      {children}
    </span>
  );
}

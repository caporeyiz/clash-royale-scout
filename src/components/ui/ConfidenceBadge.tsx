import { ShieldCheck, ShieldAlert, ShieldX } from "lucide-react";
import { Badge } from "./Badge";
import type { ConfidenceBand } from "@/lib/types";

const config: Record<
  ConfidenceBand,
  { variant: "high" | "mid" | "low"; icon: React.ReactNode }
> = {
  High: { variant: "high", icon: <ShieldCheck size={11} /> },
  Medium: { variant: "mid", icon: <ShieldAlert size={11} /> },
  Low: { variant: "low", icon: <ShieldX size={11} /> },
};

export function ConfidenceBadge({
  band,
  value,
}: {
  band: ConfidenceBand;
  value: number;
}) {
  const { variant, icon } = config[band];
  return (
    <Badge variant={variant}>
      {icon}
      <span>
        {band} · <span className="font-mono normal-case">{value.toFixed(2)}</span>
      </span>
    </Badge>
  );
}

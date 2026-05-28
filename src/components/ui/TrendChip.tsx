import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { Badge } from "./Badge";
import type { TrendFlag } from "@/lib/types";

const map: Record<
  TrendFlag,
  { variant: "high" | "low" | "neutral"; icon: React.ReactNode; label: string }
> = {
  rising: { variant: "high", icon: <TrendingUp size={11} />, label: "Rising" },
  declining: {
    variant: "low",
    icon: <TrendingDown size={11} />,
    label: "Declining",
  },
  stable: { variant: "neutral", icon: <Minus size={11} />, label: "Stable" },
};

export function TrendChip({ trend }: { trend: TrendFlag }) {
  const { variant, icon, label } = map[trend];
  return (
    <Badge variant={variant}>
      {icon}
      <span>{label}</span>
    </Badge>
  );
}

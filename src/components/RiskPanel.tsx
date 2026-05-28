import { Card, CardBody, CardHeader } from "./ui/Card";
import { Badge } from "./ui/Badge";
import { AlertTriangle } from "lucide-react";
import type { RiskFlag } from "@/lib/types";

const sevVariant: Record<RiskFlag["severity"], "low" | "mid" | "high"> = {
  low: "low",
  medium: "mid",
  high: "high",
};

export function RiskPanel({ risks }: { risks: RiskFlag[] }) {
  return (
    <Card>
      <CardHeader
        icon={<AlertTriangle size={16} />}
        title="Hidden Risks"
        subtitle="Signals the engine flagged as potential surprises or weight-shift candidates"
      />
      <CardBody className="space-y-3">
        {risks.map((r) => (
          <div
            key={r.title}
            className="rounded-lg border border-border-subtle bg-bg-elevated/40 p-3"
          >
            <div className="mb-1.5 flex items-center gap-2">
              <Badge variant={sevVariant[r.severity]}>
                {r.severity.toUpperCase()}
              </Badge>
              <span className="text-sm font-semibold text-text-primary">
                {r.title}
              </span>
            </div>
            <p className="text-[12px] leading-relaxed text-text-secondary">
              {r.detail}
            </p>
          </div>
        ))}
      </CardBody>
    </Card>
  );
}

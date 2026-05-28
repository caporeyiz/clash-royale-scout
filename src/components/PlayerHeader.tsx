import type { ScoutingReport } from "@/lib/types";
import { ConfidenceBadge } from "./ui/ConfidenceBadge";
import { Badge } from "./ui/Badge";
import { Radar, Clock } from "lucide-react";

export function PlayerHeader({ report }: { report: ScoutingReport }) {
  const { player, format, opponentContext, confidence, confidenceBand } = report;
  const generated = new Date(report.generatedAt);

  return (
    <div className="relative overflow-hidden rounded-2xl border border-border-subtle bg-gradient-to-br from-bg-panel via-bg-card to-bg-base p-6">
      <div className="absolute inset-0 bg-grid-faint [background-size:32px_32px] opacity-40" />
      <div className="relative flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-4">
          <div
            className="flex h-16 w-16 items-center justify-center rounded-full text-2xl font-bold"
            style={{
              background: `radial-gradient(circle at 30% 30%, ${player.avatarColor}40, transparent 70%)`,
              border: `1px solid ${player.avatarColor}55`,
              color: player.avatarColor,
              boxShadow: `0 0 20px ${player.avatarColor}30`,
            }}
          >
            {player.name.slice(0, 1)}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-bold tracking-tight text-text-primary">
                {player.name}
              </h1>
              <span className="font-mono text-xs text-text-muted">
                {player.tag}
              </span>
            </div>
            <div className="mt-1 flex flex-wrap items-center gap-2">
              {player.team && <Badge variant="purple">{player.team}</Badge>}
              <Badge>{player.region}</Badge>
              <Badge variant="cyan">{format}</Badge>
              {opponentContext && opponentContext.archetype !== "Unknown" && (
                <span className="text-xs text-text-muted">
                  vs your <span className="text-text-secondary">{opponentContext.archetype}</span>
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-col items-end gap-2">
          <ConfidenceBadge band={confidenceBand} value={confidence} />
          <div className="flex items-center gap-3 text-[11px] text-text-muted">
            <span className="flex items-center gap-1">
              <Radar size={12} />
              Engine v0.1
            </span>
            <span className="flex items-center gap-1">
              <Clock size={12} />
              {generated.toUTCString().slice(5, 22)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

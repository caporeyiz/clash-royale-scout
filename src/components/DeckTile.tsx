import type { Deck } from "@/lib/types";
import { Badge } from "./ui/Badge";
import { Droplet } from "lucide-react";

const roleColor: Record<string, string> = {
  wincon: "text-accent-cyan border-accent-cyan/40 bg-accent-cyan/5",
  spell: "text-accent-purple border-accent-purple/40 bg-accent-purple/5",
  defense: "text-signal-mid border-signal-mid/40 bg-signal-mid/5",
  support: "text-accent-lime border-accent-lime/40 bg-accent-lime/5",
  cycle: "text-text-muted border-border-subtle bg-bg-elevated",
};

export function DeckTile({ deck }: { deck: Deck }) {
  return (
    <div className="rounded-lg border border-border-subtle bg-bg-elevated/40 p-3">
      <div className="mb-2 flex items-center justify-between">
        <div>
          <div className="text-sm font-semibold text-text-primary">{deck.name}</div>
          <div className="text-[11px] text-text-muted">{deck.archetype}</div>
        </div>
        <Badge>
          <Droplet size={10} />
          <span className="font-mono">{deck.avgElixir.toFixed(1)}</span>
        </Badge>
      </div>
      <div className="grid grid-cols-4 gap-1.5">
        {deck.cards.map((c) => (
          <div
            key={c.name}
            className={`relative flex aspect-square flex-col items-center justify-center rounded-md border px-1 text-center ${
              roleColor[c.role] ?? roleColor.cycle
            }`}
            title={`${c.name} · ${c.role} · ${c.elixir} elixir`}
          >
            {c.isEvo && (
              <span className="absolute -top-1 -right-1 rounded-full bg-accent-magenta px-1 text-[8px] font-bold text-white">
                EVO
              </span>
            )}
            <span className="text-[10px] font-semibold leading-tight">
              {c.name}
            </span>
            <span className="mt-0.5 font-mono text-[9px] opacity-70">
              {c.elixir}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

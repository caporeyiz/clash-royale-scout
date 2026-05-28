/**
 * Schema for the prediction engine's output.
 * The frontend treats this as the single source of truth — every number
 * shown in the UI MUST trace back to a field here. The AI scouting
 * narrative is generated downstream and validated against this payload.
 */

export type ConfidenceBand = "High" | "Medium" | "Low";

export type Format = "Bo1" | "Bo3" | "Bo5" | "Bo7";

export type TrendFlag = "rising" | "declining" | "stable";

export interface ArchetypePrediction {
  /** Canonical archetype name, e.g. "Miner Poison" */
  archetype: string;
  /** Probability in [0, 1]. The distribution sums to 1 across all entries. */
  p: number;
  /** Identity cards that define the archetype (used for chip rendering) */
  identityCards: string[];
  /** Human-readable evidence strings produced by the engine, not the LLM */
  evidence: string[];
  /** Meta trend flag from the Meta Engine (rolling z-score) */
  trend: TrendFlag;
  /** Most-recent observed share in the relevant pool (tournament / ladder) */
  metaShare: number;
}

export interface DeckCard {
  name: string;
  elixir: number;
  role: "wincon" | "spell" | "cycle" | "defense" | "support";
  isEvo?: boolean;
}

export interface Deck {
  name: string;
  archetype: string;
  cards: DeckCard[];
  avgElixir: number;
}

export interface CounterPick {
  deck: Deck;
  ewr: number; // Expected Win Rate against the predicted distribution
  minWr: number; // worst-case WR vs credible threats (P >= 0.05)
  maxWr: number; // best-case WR vs credible threats
  stdev: number; // sqrt(variance) across distribution
}

export interface CounterRecommendation {
  safest: CounterPick;
  upside: CounterPick;
  balanced: CounterPick;
}

export interface RiskFlag {
  severity: "low" | "medium" | "high";
  title: string;
  detail: string;
}

export interface SignalWeights {
  recent: number;
  tournament: number;
  matchup: number;
  comfort: number;
  meta: number;
  patch: number;
  format: number;
}

export interface Player {
  tag: string;
  name: string;
  team?: string;
  region: string;
  avatarColor: string; // hex used for the gradient ring
}

export interface ScoutingReport {
  player: Player;
  opponentContext?: {
    archetype: string;
    youAreBringing?: string;
  };
  format: Format;
  generatedAt: string; // ISO timestamp
  predictions: ArchetypePrediction[];
  confidence: number; // 0..1 from inverse normalized entropy
  confidenceBand: ConfidenceBand;
  signalWeights: SignalWeights;
  counter: CounterRecommendation;
  risks: RiskFlag[];
  prepNotes: string[];
  patchContext: {
    patchName: string;
    daysSince: number;
    keyDeltas: { card: string; deltaPct: number }[];
  };
}

import type { ScoutingReport, Deck } from "./types";

/**
 * Seeded scouting reports for the demo.
 * Numbers here are placeholders that obey the engine's invariants:
 *   - Σ predictions[].p === 1
 *   - confidence ∈ [0, 1], banded High/Medium/Low
 *   - Σ signalWeights === 1
 *
 * Swap this file for a live API client to ship.
 */

const minerPoison: Deck = {
  name: "Miner Poison Cycle",
  archetype: "Miner Poison",
  avgElixir: 3.1,
  cards: [
    { name: "Miner", elixir: 3, role: "wincon" },
    { name: "Poison", elixir: 4, role: "spell" },
    { name: "Bats", elixir: 2, role: "support" },
    { name: "Ice Spirit", elixir: 1, role: "cycle" },
    { name: "Skeletons", elixir: 1, role: "cycle" },
    { name: "Bomb Tower", elixir: 4, role: "defense" },
    { name: "Magic Archer", elixir: 4, role: "support", isEvo: true },
    { name: "The Log", elixir: 2, role: "spell" },
  ],
};

const royalHogs: Deck = {
  name: "Royal Hogs Earthquake",
  archetype: "Royal Hogs",
  avgElixir: 3.5,
  cards: [
    { name: "Royal Hogs", elixir: 5, role: "wincon" },
    { name: "Earthquake", elixir: 3, role: "spell" },
    { name: "Royal Recruits", elixir: 7, role: "defense" },
    { name: "Zappies", elixir: 4, role: "defense" },
    { name: "Barbarian Barrel", elixir: 2, role: "spell" },
    { name: "Goblin Cage", elixir: 4, role: "defense" },
    { name: "Flying Machine", elixir: 4, role: "support", isEvo: true },
    { name: "Fireball", elixir: 4, role: "spell" },
  ],
};

const mortarCycle: Deck = {
  name: "Mortar Cycle",
  archetype: "Mortar Cycle",
  avgElixir: 2.6,
  cards: [
    { name: "Mortar", elixir: 4, role: "wincon" },
    { name: "Knight", elixir: 3, role: "defense", isEvo: true },
    { name: "Ice Spirit", elixir: 1, role: "cycle" },
    { name: "Skeletons", elixir: 1, role: "cycle" },
    { name: "Ice Golem", elixir: 2, role: "defense" },
    { name: "Tesla", elixir: 4, role: "defense" },
    { name: "Rocket", elixir: 6, role: "spell" },
    { name: "The Log", elixir: 2, role: "spell" },
  ],
};

const lavaLoon: Deck = {
  name: "LavaLoon",
  archetype: "Lava Loon",
  avgElixir: 4.0,
  cards: [
    { name: "Lava Hound", elixir: 7, role: "wincon" },
    { name: "Balloon", elixir: 5, role: "wincon" },
    { name: "Mega Minion", elixir: 3, role: "support" },
    { name: "Skeleton Dragons", elixir: 4, role: "support" },
    { name: "Guards", elixir: 3, role: "defense" },
    { name: "Tombstone", elixir: 3, role: "defense" },
    { name: "Fireball", elixir: 4, role: "spell", isEvo: true },
    { name: "Zap", elixir: 2, role: "spell" },
  ],
};

const ramRider: Deck = {
  name: "Ram Rider Bridge Spam",
  archetype: "Bridge Spam",
  avgElixir: 3.6,
  cards: [
    { name: "Ram Rider", elixir: 5, role: "wincon" },
    { name: "Bandit", elixir: 3, role: "wincon", isEvo: true },
    { name: "Battle Ram", elixir: 4, role: "wincon" },
    { name: "Magic Archer", elixir: 4, role: "support" },
    { name: "Electro Wizard", elixir: 4, role: "defense" },
    { name: "Cannon", elixir: 3, role: "defense" },
    { name: "Lightning", elixir: 6, role: "spell" },
    { name: "The Log", elixir: 2, role: "spell" },
  ],
};

const eGolem: Deck = {
  name: "Electro Giant Bait",
  archetype: "Electro Giant",
  avgElixir: 4.2,
  cards: [
    { name: "Electro Giant", elixir: 7, role: "wincon" },
    { name: "Tornado", elixir: 3, role: "spell" },
    { name: "Lightning", elixir: 6, role: "spell" },
    { name: "Mega Minion", elixir: 3, role: "support" },
    { name: "Bowler", elixir: 5, role: "defense" },
    { name: "Tombstone", elixir: 3, role: "defense" },
    { name: "Phoenix", elixir: 4, role: "support" },
    { name: "Zap", elixir: 2, role: "spell" },
  ],
};

export const REPORTS: Record<string, ScoutingReport> = {
  "PRO-MINER-POISON": {
    player: {
      tag: "#2GP9LY8R",
      name: "Hazard",
      team: "Team Liquid",
      region: "EU",
      avatarColor: "#00e5ff",
    },
    opponentContext: { archetype: "Hog 2.6 Cycle" },
    format: "Bo5",
    generatedAt: "2026-05-29T08:14:00Z",
    predictions: [
      {
        archetype: "Miner Poison",
        p: 0.54,
        identityCards: ["Miner", "Poison"],
        evidence: [
          "Played 7 of last 10 tournament matches as Miner Poison",
          "Last 3 Bo5 sets vs Hog Cycle: opened with Miner Poison in all 3",
          "Recent-usage signal dominates (α_rec contribution 0.41)",
        ],
        trend: "stable",
        metaShare: 0.11,
      },
      {
        archetype: "Log Bait",
        p: 0.22,
        identityCards: ["Goblin Barrel", "Princess"],
        evidence: [
          "Historical comfort pick — 38% all-time usage",
          "2-0 vs Hog Cycle the last time he ran Log Bait",
        ],
        trend: "stable",
        metaShare: 0.08,
      },
      {
        archetype: "Mortar Cycle",
        p: 0.14,
        identityCards: ["Mortar", "Rocket"],
        evidence: [
          "Used 1 of last 30 matches — comfort-only signal",
          "Tournament-format swap pattern detected on game 4 of Bo5",
        ],
        trend: "rising",
        metaShare: 0.06,
      },
      {
        archetype: "X-Bow 2.9",
        p: 0.06,
        identityCards: ["X-Bow", "Tesla"],
        evidence: ["Rising meta trend (z=2.1) but no usage in last 14 days"],
        trend: "rising",
        metaShare: 0.05,
      },
      {
        archetype: "Other",
        p: 0.04,
        identityCards: [],
        evidence: ["Long-tail mass after softmax normalization"],
        trend: "stable",
        metaShare: 0.0,
      },
    ],
    confidence: 0.74,
    confidenceBand: "High",
    signalWeights: {
      recent: 0.34,
      tournament: 0.22,
      matchup: 0.16,
      comfort: 0.08,
      meta: 0.08,
      patch: 0.08,
      format: 0.04,
    },
    counter: {
      safest: {
        deck: royalHogs,
        ewr: 0.56,
        minWr: 0.52,
        maxWr: 0.61,
        stdev: 0.04,
      },
      upside: {
        deck: mortarCycle,
        ewr: 0.51,
        minWr: 0.39,
        maxWr: 0.68,
        stdev: 0.11,
      },
      balanced: {
        deck: lavaLoon,
        ewr: 0.57,
        minWr: 0.48,
        maxWr: 0.63,
        stdev: 0.06,
      },
    },
    risks: [
      {
        severity: "medium",
        title: "Possible Bridge Spam swap in game 4",
        detail:
          "Post-patch S_pat multiplier on Bandit = 1.4. Hazard has switched to Bridge Spam in 2 of the last 3 Bo5 game-4 situations when down 1-2.",
      },
      {
        severity: "low",
        title: "Evo Magic Archer rotation",
        detail:
          "Evo slot was Bats in older logs — recent 2 matches show Evo Magic Archer. Adjust spell timing accordingly.",
      },
    ],
    prepNotes: [
      "Cycle Royal Hogs into the 2x elixir to force a defensive Poison.",
      "Hold Earthquake for Bomb Tower placement — single value play wins the matchup on tempo.",
      "If opponent leaks Goblin Barrel in game 1, re-weight to the Log Bait branch and bring a fireball-bait deck for game 2.",
    ],
    patchContext: {
      patchName: "May 2026 Balance",
      daysSince: 12,
      keyDeltas: [
        { card: "Bandit", deltaPct: 0.4 },
        { card: "Poison", deltaPct: -0.08 },
        { card: "Royal Hogs", deltaPct: 0.12 },
      ],
    },
  },

  "PRO-BRIDGE-SPAM": {
    player: {
      tag: "#R8Y2L0PV",
      name: "Mugi",
      team: "SK Gaming",
      region: "APAC",
      avatarColor: "#b14aff",
    },
    opponentContext: { archetype: "LavaLoon" },
    format: "Bo7",
    generatedAt: "2026-05-29T08:14:00Z",
    predictions: [
      {
        archetype: "Bridge Spam",
        p: 0.41,
        identityCards: ["Ram Rider", "Bandit", "Battle Ram"],
        evidence: [
          "Primary deck in 12 of last 20 tournament matches",
          "Bandit S_pat multiplier 1.40 favors continued use",
          "Bo7 format diversity penalty applied — prediction softened",
        ],
        trend: "rising",
        metaShare: 0.13,
      },
      {
        archetype: "Royal Giant Lightning",
        p: 0.25,
        identityCards: ["Royal Giant", "Lightning"],
        evidence: [
          "Mugi's 2nd-most-used archetype across the season (24%)",
          "Used as game 5 swap in 4 of last 5 Bo7 sets",
        ],
        trend: "stable",
        metaShare: 0.09,
      },
      {
        archetype: "3.0 Xbow",
        p: 0.18,
        identityCards: ["X-Bow", "Tesla", "Knight"],
        evidence: [
          "Wildcard pick — historically saved for elimination scenarios",
          "Rising meta trend (z=2.3)",
        ],
        trend: "rising",
        metaShare: 0.07,
      },
      {
        archetype: "Beatdown (Golem)",
        p: 0.10,
        identityCards: ["Golem", "Night Witch"],
        evidence: ["Niche comfort pick — 9% all-time"],
        trend: "declining",
        metaShare: 0.04,
      },
      {
        archetype: "Other",
        p: 0.06,
        identityCards: [],
        evidence: ["Long-tail mass"],
        trend: "stable",
        metaShare: 0.0,
      },
    ],
    confidence: 0.52,
    confidenceBand: "Medium",
    signalWeights: {
      recent: 0.28,
      tournament: 0.22,
      matchup: 0.10,
      comfort: 0.12,
      meta: 0.10,
      patch: 0.10,
      format: 0.08,
    },
    counter: {
      safest: {
        deck: eGolem,
        ewr: 0.54,
        minWr: 0.49,
        maxWr: 0.60,
        stdev: 0.04,
      },
      upside: {
        deck: mortarCycle,
        ewr: 0.50,
        minWr: 0.36,
        maxWr: 0.71,
        stdev: 0.13,
      },
      balanced: {
        deck: minerPoison,
        ewr: 0.53,
        minWr: 0.45,
        maxWr: 0.62,
        stdev: 0.07,
      },
    },
    risks: [
      {
        severity: "high",
        title: "Game 5 RG Lightning swap probability spikes if down 2-2",
        detail:
          "In 4 of last 5 Bo7 sets at 2-2, Mugi swapped to RG Lightning. Counter selection should be safe across both Bridge Spam and RG branches.",
      },
      {
        severity: "medium",
        title: "Bo7 increases archetype diversity",
        detail:
          "Format-conditioned signal (α_fmt) suggests at least 3 distinct archetypes will appear. Single-deck counter strategy is risky.",
      },
    ],
    prepNotes: [
      "Bring a deck with reliable mini-tank defense (Knight / Ice Golem) — covers both Bandit pressure and RG punishes.",
      "Bo7: stage 2 swap deck pre-built for the RG Lightning branch. Don't burn it in game 1.",
      "Watch elixir trade on Bandit dashes — punishing dash-into-cannon is the EV-positive line.",
    ],
    patchContext: {
      patchName: "May 2026 Balance",
      daysSince: 12,
      keyDeltas: [
        { card: "Bandit", deltaPct: 0.4 },
        { card: "Royal Giant", deltaPct: 0.05 },
        { card: "Lightning", deltaPct: -0.03 },
      ],
    },
  },

  "PRO-XBOW": {
    player: {
      tag: "#YV28Q9LR",
      name: "Cygnus",
      team: "Tribe Gaming",
      region: "NA",
      avatarColor: "#a8ff3e",
    },
    opponentContext: { archetype: "Unknown" },
    format: "Bo3",
    generatedAt: "2026-05-29T08:14:00Z",
    predictions: [
      {
        archetype: "X-Bow 2.9",
        p: 0.32,
        identityCards: ["X-Bow", "Tesla"],
        evidence: [
          "Career-defining specialist — 61% all-time on X-Bow",
          "Only 4 of last 12 matches were X-Bow — recent dip",
        ],
        trend: "stable",
        metaShare: 0.05,
      },
      {
        archetype: "Mortar Cycle",
        p: 0.24,
        identityCards: ["Mortar", "Rocket"],
        evidence: [
          "Tested in 5 of last 12 matches",
          "Rising trend post-patch (Knight Evo buff)",
        ],
        trend: "rising",
        metaShare: 0.06,
      },
      {
        archetype: "Miner Poison",
        p: 0.18,
        identityCards: ["Miner", "Poison"],
        evidence: ["3 of last 12 matches — uncharacteristic"],
        trend: "stable",
        metaShare: 0.11,
      },
      {
        archetype: "Hog 2.6 Cycle",
        p: 0.14,
        identityCards: ["Hog Rider", "Musketeer"],
        evidence: ["Wildcard pick — surprise factor"],
        trend: "stable",
        metaShare: 0.09,
      },
      {
        archetype: "Other",
        p: 0.12,
        identityCards: [],
        evidence: ["High entropy — long tail accounts for 12% mass"],
        trend: "stable",
        metaShare: 0.0,
      },
    ],
    confidence: 0.38,
    confidenceBand: "Low",
    signalWeights: {
      recent: 0.32,
      tournament: 0.18,
      matchup: 0.06,
      comfort: 0.20,
      meta: 0.10,
      patch: 0.10,
      format: 0.04,
    },
    counter: {
      safest: {
        deck: lavaLoon,
        ewr: 0.55,
        minWr: 0.46,
        maxWr: 0.64,
        stdev: 0.06,
      },
      upside: {
        deck: ramRider,
        ewr: 0.52,
        minWr: 0.34,
        maxWr: 0.69,
        stdev: 0.12,
      },
      balanced: {
        deck: royalHogs,
        ewr: 0.54,
        minWr: 0.44,
        maxWr: 0.62,
        stdev: 0.07,
      },
    },
    risks: [
      {
        severity: "high",
        title: "Distribution entropy is high",
        detail:
          "Confidence = 0.38 (Low). The engine cannot commit. Treat this as a coin-flip read and prioritize a deck with the best worst-case (max-min) profile.",
      },
      {
        severity: "medium",
        title: "Specialist regression mean",
        detail:
          "Cygnus's recent X-Bow dip may reverse to historical comfort. Don't fully abandon anti-siege prep.",
      },
    ],
    prepNotes: [
      "Bring LavaLoon — strongest min-WR across the distribution. Sacrifices ceiling for floor.",
      "Have a Mortar/X-Bow-safe spell rotation rehearsed (Lightning placement on Tesla + Bow).",
      "If game 1 reveals X-Bow, condition the engine on that card — P(X-Bow) jumps to ~0.71 and the counter recommendation will refresh.",
    ],
    patchContext: {
      patchName: "May 2026 Balance",
      daysSince: 12,
      keyDeltas: [
        { card: "Knight (Evo)", deltaPct: 0.18 },
        { card: "X-Bow", deltaPct: -0.02 },
        { card: "Mortar", deltaPct: 0.07 },
      ],
    },
  },
};

export function listReports() {
  return Object.entries(REPORTS).map(([tag, r]) => ({
    tag,
    name: r.player.name,
    team: r.player.team,
    region: r.player.region,
    confidence: r.confidence,
    confidenceBand: r.confidenceBand,
    topArchetype: r.predictions[0].archetype,
    topP: r.predictions[0].p,
    format: r.format,
    avatarColor: r.player.avatarColor,
  }));
}

export function getReport(tag: string): ScoutingReport | undefined {
  return REPORTS[tag.toUpperCase()];
}

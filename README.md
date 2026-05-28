# Clash Royale Scout

Professional opponent preparation platform for competitive Clash Royale players.

> **What is my opponent most likely to play next, and what should I bring against it?**

This is the MVP frontend — a dark, esports-style scouting dashboard driven by mocked output from the prediction engine described in [docs/SYSTEM.md](docs/SYSTEM.md). The mathematical core (archetype clustering, probability engine, counter engine, meta engine) is specified end-to-end; the live data ingestion and engine implementation will land in the next milestone.

## Stack

- **Next.js 15** (App Router) + **React 19**
- **TypeScript** strict mode
- **Tailwind CSS** with a custom dark esports palette
- **lucide-react** for icons
- Zero backend in the MVP — the UI consumes a typed mock that matches the engine's output schema, so swapping in the real engine is a one-file change.

## Running locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

Try one of the seeded scouting reports:

- `/scout/PRO-MINER-POISON` — high-confidence Miner Poison player
- `/scout/PRO-BRIDGE-SPAM` — medium-confidence Bridge Spam main with format-sensitive swaps
- `/scout/PRO-XBOW` — low-confidence X-Bow specialist (entropic distribution)

## Project layout

```
src/
  app/                 # Next.js app router pages
    page.tsx           # landing + player search
    scout/[tag]/       # scouting report
  components/          # report sections + UI primitives
  lib/
    types.ts           # ScoutingReport schema (matches engine output)
    mockData.ts        # seeded reports for demo
    engine.ts          # adapter — point this at the real engine later
```

## How the prediction engine works

See [docs/SYSTEM.md](docs/SYSTEM.md) for the full specification. Summary:

- **Archetype engine** — role-weighted Jaccard similarity + HDBSCAN clustering, identity-card constraints. Variants like *Miner Poison v1/v2/v3* collapse to one archetype.
- **Probability engine** — weighted sum of signals (recent usage, tournament usage, matchup history, comfort, meta share, balance patch deltas, format), exponential time decay, softmax normalization. Confidence derived from inverse normalized entropy.
- **Counter engine** — `EWR = Σ P(D_opp) · WR(D_me vs D_opp)`, plus min/max/variance for safe vs upside picks. Bo-N formats converted via Markov chain.
- **Meta engine** — auto-reweights signal coefficients via nightly gradient descent on negative log-likelihood against the prior day's actual picks.
- **AI layer** — generates the scouting narrative from a frozen JSON payload. Numbers must be quoted verbatim; a validator rejects any LLM output containing stats not in the payload.

## Status

- [x] System design
- [x] Frontend MVP with mocked engine output
- [ ] Postgres + ClickHouse schema
- [ ] RoyaleAPI / Clash Royale API ingestion
- [ ] Archetype clusterer (Python service)
- [ ] Probability engine
- [ ] Counter engine
- [ ] Meta engine auto-reweighter
- [ ] LLM scouting narrative + numeric validator
- [ ] Live in-match conditional updates (leaked-card mode)

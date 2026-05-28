# CR Scout — System Specification

> The mathematical engine is the source of truth. The AI layer interprets — it never invents statistics.

## 1. Architecture

```
Ingestion → Normalization → Mathematical Core → AI Layer → API → Web Client
            (Postgres + ClickHouse + Redis)
```

The mathematical core has four cooperating modules:

- **Archetype engine** — clusters decks; assigns archetype + confidence.
- **Probability engine** — produces `P(A | player, matchup, format)`, `P(D | A, player)`, `P(c | …)`.
- **Counter engine** — turns the predicted distribution into a deck recommendation under EV + risk constraints.
- **Meta engine** — auto-reweights signal coefficients nightly; flags trending / declining archetypes; ingests balance patches.

## 2. Archetype engine

Deck similarity uses role-weighted Jaccard:

```
SimW(A, B) = Σ_{c ∈ A ∩ B} w(c)  /  Σ_{c ∈ A ∪ B} w(c)
```

Wincons and identity spells get higher `w(c)` than fillers.

Clustering: **HDBSCAN** on `1 − SimW` over the last 90 days of competitive decks. Each cluster's **identity card set** = cards present in ≥ 80 % of members. A deck joins archetype `Aᵢ` iff it contains all identity cards and `SimW(D, centroidᵢ) ≥ 0.55`.

So `Miner Poison v1/v2/v3` all collapse to one archetype because they share `{Miner, Poison}` and high `SimW`.

Per-deck archetype confidence:

```
ArchConf(D, Aᵢ) = SimW(D, centroidᵢ) · |D ∩ identity(Aᵢ)| / |identity(Aᵢ)|
```

## 3. Probability engine

### Signals

| Signal       | Symbol  | Description                                                 |
|--------------|---------|-------------------------------------------------------------|
| Recent usage | `S_rec` | Last 30 matches, exponentially time-decayed                 |
| Tournament   | `S_tnm` | Tournaments only, last 90 d                                 |
| Matchup      | `S_mu`  | Usage when historically facing the same opponent archetype  |
| Comfort      | `S_com` | All-time usage share, log-smoothed                          |
| Meta         | `S_met` | Global meta share at current tier                           |
| Patch        | `S_pat` | Per-card post-patch usage multiplier                        |
| Format       | `S_fmt` | Conditioned on Bo1/Bo3/Bo5/Bo7                              |

### Time decay

```
w(t) = exp(−λ · (t_now − t_match)),  λ = ln(2) / half_life_days
```

Defaults: `half_life_recent = 14 d`, `half_life_tournament = 30 d`, `half_life_comfort = 60 d`.

### Archetype probability

```
                Σ_k  α_k · S_k(A | p, m, f)
P(A | p, m, f) = ─────────────────────────────────
                 Σ_{A'} Σ_k  α_k · S_k(A' | p, m, f)
```

Default α (overridden nightly by the Meta engine):

```
α_rec = 0.30   α_tnm = 0.20   α_mu = 0.15
α_com = 0.10   α_met = 0.10   α_pat = 0.10   α_fmt = 0.05
```

### Deck probability

```
P(D | A, p) = ArchConf(D, A) · RecentDeckShare(D | p, A)
P(D | p, m, f) = P(D | A, p) · P(A | p, m, f)
```

### Card probability (for partial-info / leaked-card mode)

```
P(c | p, m, f) = Σ_D 𝟙[c ∈ D] · P(D | p, m, f)
```

When the opponent's first match reveals a card, condition on it and renormalize.

### Confidence

```
H(P) = −Σ_A P(A) · log₂ P(A)
Confidence = 1 − H(P) / log₂(N_archetypes)
```

Bands: **High** ≥ 0.70, **Medium** 0.45–0.70, **Low** < 0.45.

## 4. Counter engine

```
EWR(D_me)       = Σ P(D_opp) · WR(D_me vs D_opp)
Var(D_me)       = Σ P(D_opp) · (WR(D_me vs D_opp) − EWR)²
MinWR(D_me)     = min over D_opp with P(D_opp) ≥ 0.05
MaxWR(D_me)     = max over D_opp with P(D_opp) ≥ 0.05
```

WR is Laplace-smoothed: `(wins + 1) / (games + 2)`.

Recommendations:

- **Safest** = argmax `MinWR`
- **High upside** = argmax `MaxWR`
- **Balanced** = argmax `EWR − β · sqrt(Var)`, default β = 0.5

For Bo-N: a Markov chain over per-game outcomes converts `EWR` to `P(win the set)`.

## 5. Meta engine

**Balance patch impact** per card:

```
PatchMultiplier(c) = UsageShare_post(c, 14 d) / UsageShare_pre(c, 14 d)
```

This feeds `S_pat` and dampens pre-patch matchup WRs (7 d half-life after release).

**Trend detection** — rolling z-score on archetype share:

```
z(A, t) = (share(A, t) − μ_30d) / σ_30d
```

`z > 2` → **rising**, `z < −2` → **declining**.

**Auto-reweighting** — gradient descent on the previous day's negative log-likelihood, projected onto the simplex:

```
α_k ← α_k − η · ∂NLL/∂α_k   then project: Σα_k = 1, α_k ≥ 0
```

## 6. AI layer

The LLM receives the engine's frozen JSON payload and produces a scouting narrative. Hard constraints:

- All numbers MUST be quoted verbatim from the payload.
- No archetype, card, deck or stat may appear in the output unless it is in the payload.
- A numeric-token validator rejects any LLM output containing numbers absent from the payload.

## 7. Database schema

PostgreSQL (canonical): `players`, `cards`, `decks`, `deck_cards`, `archetypes`, `deck_archetypes`, `matches`, `match_players`, `tournaments`, `balance_patches`, `card_patch_impact`, `meta_snapshots`, `matchup_stats`.

ClickHouse mirror of `match_players` partitioned by `toYYYYMM(played_at)` for sliding-window analytics. Redis for hot-cache features (< 200 ms scouting requests).

See [README.md](../README.md#status) for current implementation status.

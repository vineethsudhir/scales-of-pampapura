# DeepSeek QA Playtester & Game-Design Critic Skill — Hampi Trader

Use this skill whenever you are tasked with playing, stress-testing, auditing, or critiquing **Hampi Trader**.

## 1. How to Play the Game Headlessly (Real Simulation Runs)
Run full or custom step-by-step games directly against the real simulation engine using Node:

```bash
# Built-in player personas (runs full 28-day arcs or until an ending)
node tools/qa-driver.ts --seed 1509 --persona wage_worker
node tools/qa-driver.ts --seed 1509 --persona reckless_employer
node tools/qa-driver.ts --seed 1509 --persona toll_smuggler
node tools/qa-driver.ts --seed 1509 --persona council_climber
node tools/qa-driver.ts --seed 1509 --persona italy_voyager

# Custom turn-by-turn command script (returns full state & event trace!)
node tools/qa-driver.ts --seed 1509 --script '[
  {"t":"work"},
  {"t":"buy","good":"pepper","qty":2},
  {"t":"travel","to":"soolai_bazaar"},
  {"t":"sell","good":"pepper","qty":2},
  {"t":"hire","worker":"porter"},
  {"t":"endDay"}
]'
```

You can also run the full test suite and Monte Carlo economy harness:
```bash
npm test
npm run balance
```

## 2. Game Rules You Must Verify During QA
1. **Onboarding & Cognitive Load (`GOALS`, `OPENS_AT` and `FEATURE` in `src/sim/data.ts`):**
   - Player starts **debt-free** in **Hampi Bazaar ONLY** (`stage === 0`, `loan === null`), with `betel` and `pepper` for sale.
   - Stage 1, Krishna: 110p worth + 3 shifts + 2 buys, or Day 3. Until then travel is refused (`krishna_locked`).
   - Stage 2, upper city + hiring + gifts: 260p + 3 profitable sales, or Day 5 (`city_locked`).
   - Stage 3, Vitthala + credit: 400p + 6 profitable sales, or Day 8 (`vitthala_locked`).
   - `borrow`, `endow`, `upgradeCart` and `acceptContract` are refused (`stage_locked`) until `featureUnlocked`. The UI must not show a button for them before that.
2. **Labour (Trading Time for Money):**
   - `{ t: "work" }` spends 1 watch for safe wages (`18p`, or `22p` in Royal Centre/Vitthala) and teaches `time_for_money`.
   - Pure wage labour should allow survival without going destitute, **but** should NOT easily reach the `5,500p` Council of Eight ending—demonstrating the real cap on trading time for money!
3. **Hiring NPC Workers (Employer Risk):**
   - `{ t: "hire", worker }` deducts upfront hire cost and adds a **fixed daily wage** obligation (`14p` / `30p` / `58p`) against **variable daily revenue**.
   - Slow days MUST produce negative net payroll (`net < 0`), teaching `employer_risk`.
   - The hilltop garland stall is the exception: 90p once, exactly `+12p` a night, never a loss, never a walkout.
   - Over-hiring without cash reserves MUST cause payroll distress / worker walkout (`-10 Maryada`).
4. **Monument deeds (`DEEDS`):** once a day each, only in their own district, no RNG.
5. **Sunka Toll Gates & Vitthala International Exchange:**
   - `porcelain` and `horse` can ONLY be bought in `vitthala_bazaar` (`vitthala_only` elsewhere).
   - Both entrances to `vitthala_bazaar` (`soolai_bazaar ↔ vitthala_bazaar` via Talarigatta, `moorish_quarter ↔ vitthala_bazaar` via Bhima's Gate) charge Sunka tolls or offer the risky Night Road.
6. **All 4 Endings Reachable & Fair:**
   - `banished` (Ending 1), `chandragiri` (Ending 2), `vesuvius` (Ending 3), `council` (Ending 4).

## 3. How to Give High-Signal QA Feedback
Structure every QA report with:
1. **Playtest Transcript & Observed Metrics** (seeds tested, commands run, ending reached, net worth, tolls paid, payroll net P&L, insights unlocked).
2. **Confirmed Bugs / Edge Cases / Softlocks** (severity: `P0 blocker`, `P1 major`, `P2 polish`, with exact file + line references and reproducible `--script` commands!).
3. **First-Time Player UX & Overwhelm Audit** (read `src/ui/ui.ts`, `src/ui/text.ts`, `src/ui/style.css` — flag anything confusing, cluttered, wordy, or intimidating for a brand-new player!).
4. **Quiet Lessons Audit** (no economics labels or lectures before Stage 2, no insight toasts; does the player genuinely *feel* wages vs capital, employer risk, tolls, liquidity vs solvency, and credit risk—or can they cheese/skip a lesson?).
5. **Top 5 Highest-Impact Concrete Fixes** (specific, actionable code/balance tweaks).

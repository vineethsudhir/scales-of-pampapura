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
1. **Onboarding & Cognitive Load (Stage 0 → Stage 1 → Stage 2):**
   - Player starts **debt-free** in **Hampi Bazaar ONLY** (`stage === 0`, `loan === null`).
   - Travelling outside Hampi Bazaar MUST be refused (`tutorial_hampi_only`) until Stage 1.
   - Only `betel` and `pepper` are purchasable in Stage 0.
   - Borrowing (`borrow`) MUST be refused (`learn_first`) until Stage 2.
   - Entering `vitthala_bazaar` MUST be refused (`vitthala_locked`) until Stage 2.
2. **Labour (Trading Time for Money):**
   - `{ t: "work" }` spends 1 watch for safe wages (`18p`, or `22p` in Royal Centre/Vitthala) and teaches `time_for_money`.
   - Pure wage labour should allow survival without going destitute, **but** should NOT easily reach the `4,000p` Council of Eight ending—demonstrating the real cap on trading time for money!
3. **Hiring NPC Workers (Employer Risk):**
   - `{ t: "hire", worker }` deducts upfront hire cost and adds a **fixed daily wage** obligation (`14p` / `30p` / `58p`) against **variable daily revenue**.
   - Slow days MUST produce negative net payroll (`net < 0`), teaching `employer_risk`.
   - Over-hiring without cash reserves MUST cause payroll distress / worker walkout (`-10 Maryada`).
4. **Sunka Toll Gates & Vitthala International Exchange:**
   - `porcelain` and `horse` can ONLY be bought in `vitthala_bazaar` (`vitthala_only` elsewhere).
   - Both entrances to `vitthala_bazaar` (`soolai_bazaar ↔ vitthala_bazaar` via Talarigatta, `moorish_quarter ↔ vitthala_bazaar` via Bhima's Gate) charge Sunka tolls or offer the risky Night Road.
5. **All 4 Endings Reachable & Fair:**
   - `banished` (Ending 1), `chandragiri` (Ending 2), `vesuvius` (Ending 3), `council` (Ending 4).

## 3. How to Give High-Signal QA Feedback
Structure every QA report with:
1. **Playtest Transcript & Observed Metrics** (seeds tested, commands run, ending reached, net worth, tolls paid, payroll net P&L, insights unlocked).
2. **Confirmed Bugs / Edge Cases / Softlocks** (severity: `P0 blocker`, `P1 major`, `P2 polish`, with exact file + line references and reproducible `--script` commands!).
3. **First-Time Player UX & Overwhelm Audit** (read `src/ui/ui.ts`, `src/ui/text.ts`, `src/ui/style.css` — flag anything confusing, cluttered, wordy, or intimidating for a brand-new player!).
4. **Capitalism Pedagogy Audit** (does the player genuinely *feel* wages vs capital, employer risk, tolls, liquidity vs solvency, and credit risk—or can they cheese/skip a lesson?).
5. **Top 5 Highest-Impact Concrete Fixes** (specific, actionable code/balance tweaks).

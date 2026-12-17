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
1. **20-Level Progression, Crossroads & No-Reading Onboarding (`LEVELS`, `OPENS_AT`, `FEATURE`, `CHOICES` in `src/sim/data.ts`):**
   - One unified `state.level` (`1..20`, save `version: 4`) replaces old stages. Player starts **debt-free** in **Hampi Bazaar ONLY** (`level === 1`, `loan === null`), with `betel` and `pepper` for sale.
   - District opens: Hampi (L1), Krishna (L3 or Day 3), Pan Supari / Moorish / Soolai (L5 or Day 5), Vitthala (L10 or Day 8). Travel before opening is refused with `districtBlock(state, to)`.
   - Features: `map` (L3), `cart` (L4), `hire` & `endow` (L5), `contracts` (L7), `credit` (L10). Sim refuses locked actions (`level_locked`) and UI hides them before `featureUnlocked(state, f)`.
   - Four story crossroads at **Levels 5, 10, 14, and 17** (`{ t: "choose", id }`): every crossroads has at least one free choice, feeds `pathOf(state)` (`council` / `voyage` / `shadow` / `survivor`), and **never locks out any of the 4 endings**.
   - **People hate reading:** no unasked line > 14 words (`MAX_WORDS = 14`), 3D golden guide arrow (`src/world/guide.ts`), `▼ BUY` / `▲ SELL!` tags, glowing next action button, and zero-memorization Cheap/Dear route hints on Trade & Map (strictly across unlocked districts).
2. **Labour (Trading Time for Money):**
   - `{ t: "work" }` spends 1 watch for safe wages (`18p` backpack, `26p` handcart, `36p` ox-cart, +`4p` in Pan Supari/Vitthala) and teaches `time_for_money`.
   - Pure wage labour should allow survival without going destitute, **but** should NOT reach the `6,600p` Council of Eight ending—demonstrating the real cap on trading time for money!
3. **Hiring NPC Workers (Employer Risk):**
   - `{ t: "hire", worker }` deducts upfront hire cost and adds a **fixed daily wage** obligation (`14p` / `30p` / `58p`) against **variable daily revenue**.
   - Slow days MUST produce negative net payroll (`net < 0`), teaching `employer_risk`.
   - The hilltop garland stall is the exception: 90p once, exactly `+12p` a night + `+1 Maryada`, never a loss, never a walkout.
   - Over-hiring without cash reserves (`cash < dailyCost + payrollCost`) MUST cause worker walkout (`-10 Maryada`, stall stays).
4. **Monument deeds (`DEEDS`):** once a day each, only in their own district, no RNG.
5. **Sunka Toll Gates & Vitthala International Exchange:**
   - `porcelain` and `horse` can ONLY be bought in `vitthala_bazaar` (`vitthala_only` elsewhere).
   - Both entrances to `vitthala_bazaar` (`soolai_bazaar ↔ vitthala_bazaar` via Talarigatta, `moorish_quarter ↔ vitthala_bazaar` via Bhima's Gate) charge Sunka tolls or offer the risky Night Road.
6. **All 4 Endings Reachable & Fair:**
   - `banished` (Ending 1), `chandragiri` (Ending 2), `vesuvius` (Ending 3, `2,500p` + `★30` Days 21–25), `council` (Ending 4, `6,600p` + `★50` + Heat 0 + debt-free Day 20).

## 3. How to Give High-Signal QA Feedback
Structure every QA report with:
1. **Playtest Transcript & Observed Metrics** (seeds tested, commands run, ending reached, net worth, tolls paid, payroll net P&L, insights unlocked).
2. **Confirmed Bugs / Edge Cases / Softlocks** (severity: `P0 blocker`, `P1 major`, `P2 polish`, with exact file + line references and reproducible `--script` commands!).
3. **First-Time Player UX & Overwhelm Audit** (read `src/ui/ui.ts`, `src/ui/text.ts`, `src/ui/style.css` — flag anything confusing, cluttered, wordy, or intimidating for a brand-new player!).
4. **Quiet Lessons Audit** (no economics labels or lectures before Stage 2, no insight toasts; does the player genuinely *feel* wages vs capital, employer risk, tolls, liquidity vs solvency, and credit risk—or can they cheese/skip a lesson?).
5. **Top 5 Highest-Impact Concrete Fixes** (specific, actionable code/balance tweaks).

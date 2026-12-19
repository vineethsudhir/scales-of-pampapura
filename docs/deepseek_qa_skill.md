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
   - Pure wage labour should allow survival without going destitute, **but** should NOT reach the `7,500p` Council of Eight ending—demonstrating the real cap on trading time for money!
3. **City Tiers I–IV & Scarce Bazaar Stands (`TIER_AT`, `STANDS` in `src/sim/data.ts`, `src/world/city.ts`):**
   - `cityTier(state)` derives purely from `state.level` (`I` L1–4 Timber & Scaffolds, `II` L5–9 Coronation Boom, `III` L10–17 Golden Metropolis, `IV` L18–20 Long Dusk).
   - 6 district stands (1 per district; replaces old `stall_attendant` worker):
     - **Fixed Rent** (`hampi_bazaar` deposit 40 / dues 8; `krishna_bazaar` deposit 60 / dues 14): `{ t: "rentStand" }`, refundable deposit on `{ t: "closeStand", at }`.
     - **Guild Charter Tender** (`soolai_bazaar`, `pan_supari`): `{ t: "tender", bid, pledge }` scored against 2 seeded rivals (`coin + Maryada + fair pledge`); losing bid refunded; 1 bid/day per district.
     - **Live Open Auction** (`moorish_quarter`, `vitthala_bazaar`): `{ t: "openAuction" }` → `{ t: "raise" }` / `{ t: "walkAway" }`; UI must never reveal `auction.cap`, and bid button warns visually once past estimated remaining worth (winner's curse).
   - **Stand Pricing (`{ t: "pricing", at, mode }`):** `volume` (steady cash), `fair` (`+1 Maryada`/night; locked when won on a fair pledge), `luxury` (high upside in Tier III / Mahanavami, volatile in Tier IV).
   - **Hiring NPC Workers (Employer Risk):** `{ t: "hire", worker }` (`porter`, `weaver_hand`, `caravan_agent`) adds fixed daily wages (`14p` / `30p` / `58p`) against variable revenue; over-hiring without reserve (`cash < dailyCost + payrollCost`) causes walkout (`-10 Maryada`).
   - **Sprawling World, Player Housing & 6 Walkable Interiors (`HOMES`, `DOORS` in `src/sim/data.ts` & `src/world/layout.ts`, `src/world/interiors.ts`):**
     - Save `version: 7` (`hampi.save.v7`). World expanded across 8 districts (6 core ring + `kamalapura` south via Kamalapura Gatehouse at Level 7 + `anegundi` north across the Tungabhadra via Coracle Ferry at Level 11), walk speed `9.7` (`×1.04`/`×1.08` with carts, `×0.55` wading in shallow Kamalapura Tank & Hiriya Canal water with bridge dryness).
     - **4-Season 112-Day Campaign (`C.days = 112`, `C.season = 28`):** Summer (1–28), Monsoon (29–56, 2× ferry fare, lush betel, tight pepper/cloth), Festival / Mahanavami (57–84, Royal Centre 1.2× demand, feast stand footfall), Harvest (85–112, calm 0.75× ferry, cheaper betel/cloth). Court sits Day 84 (`seatWorth: 58000`, `★50`); Lorenzo's Ship Days 85–98 (`voyageWorth: 7500`, `★30`).
     - 4 Homes (`loft` Hampi 5p/night, `canal` Krishna L4 60p deposit / 9p / 20 chest, `townhouse` Soolai L7 160p / 15p / 45 chest / +1★, `haveli` Pan Supari L11 320p / 24p / 90 chest / +2★): `{ t: "rentHome", id }`, `{ t: "stash" | "unstash", good, qty }`, `{ t: "tea" }` (6p once/day at Tavern).
     - Chest goods never wilt, are never taxed/seized on night road, warhorses cannot be stashed, gems take 10 chest space, downsizing overflows to cart or refuses `home_full` without losing goods.
     - 6 walkable interior types (`guild`, `home` ×4 tiers, `tavern`, `warehouse`, `foreign_house`, `palace_hall`) — exiting south or `B`/`Esc` always places the trader cleanly on `doorstep(place)`.
     - Audio & wading: louder toll-gate cue + barrier-lift drum/horn call (`barricades.ts` `onLift`) + water splash/slosh (`audio.ts`).
4. **Monument deeds (`DEEDS`):** once a day each, only in their own district, no RNG.
5. **Sunka Toll Gates & Vitthala International Exchange:**
   - `porcelain` and `horse` can ONLY be bought in `vitthala_bazaar` (`vitthala_only` elsewhere).
   - Both entrances to `vitthala_bazaar` (`soolai_bazaar ↔ vitthala_bazaar` via Talarigatta, `moorish_quarter ↔ vitthala_bazaar` via Bhima's Gate) charge Sunka tolls or offer the risky Night Road.
6. **All 4 Endings Reachable & Fair:**
   - `banished` (Ending 1), `chandragiri` (Ending 2), `vesuvius` (Ending 3, `2,500p` + `★30` Days 21–25), `council` (Ending 4, `7,500p` + `★50` + Heat 0 + debt-free Day 20).

## 3. How to Give High-Signal QA Feedback
Structure every QA report with:
1. **Playtest Transcript & Observed Metrics** (seeds tested, commands run, ending reached, net worth, tolls paid, payroll net P&L, insights unlocked).
2. **Confirmed Bugs / Edge Cases / Softlocks** (severity: `P0 blocker`, `P1 major`, `P2 polish`, with exact file + line references and reproducible `--script` commands!).
3. **First-Time Player UX & Overwhelm Audit** (read `src/ui/ui.ts`, `src/ui/text.ts`, `src/ui/style.css` — flag anything confusing, cluttered, wordy, or intimidating for a brand-new player!).
4. **Quiet Lessons Audit** (no economics labels or lectures before Stage 2, no insight toasts; does the player genuinely *feel* wages vs capital, employer risk, tolls, liquidity vs solvency, and credit risk—or can they cheese/skip a lesson?).
5. **Top 5 Highest-Impact Concrete Fixes** (specific, actionable code/balance tweaks).

# Hampi Trader: Architecture

Status: ready to build. Date: 2026-12-16.

**Reading guide**

| You are | Read |
|---|---|
| Deciding direction | §1–§3 |
| The lead building the prototype | All of it. Start at §6, "Scaffold in one command" |
| Model Agent A or B | §5 only, plus your own table in §5.6 or §5.7 |

**What was tested.** Every code block marked with a `<!-- file: … -->` comment was run in a scratch project before it was put here: strict type-check, 47 passing tests, a production build, and a grey-box render of the full map. The economy numbers come from 2,000 simulated runs per skill level (§4.6). Nothing here has been played by a human yet, so run length and fun are still estimates.

**Which document wins.** [historical_research.md](historical_research.md) was written in parallel and proposes a larger game: 48 turns, seven districts, fourteen goods and six player stats. For the prototype:

| Question | Follow |
|---|---|
| Rules, numbers, calendar, districts, goods, coordinates, colours, ending triggers | **This document** |
| Character names and voices, ending scenes and card text, historical facts and their confidence tags | **The research document** |
| Its extra systems (Seva, Favour, Trust, seasons, warehouses, eight more goods) | Later, as Steam campaign content |

---

## 1. Decisions

| # | Decision | Reason |
|---|---|---|
| 1 | **Launch in the browser. Treat Steam as a later release, earned by retention data.** | The game's hardest problem is getting a stranger to try it, and a link solves that. |
| 2 | Vite + TypeScript + Three.js (WebGL2), one static bundle, no server. | The grey-box build of the whole city is 147 KB gzipped, Three.js included. |
| 3 | `src/sim/` is pure TypeScript: no DOM, no Three.js, no clock, no `Math.random`. The full state is plain JSON. | The same simulation runs in the browser, in Electron and in Node tests. |
| 4 | Plain TypeScript DOM for the UI. **No React.** | About eight panels that change only when a command runs. One `render(state)` function covers it. |
| 5 | All models are procedural code, baked to vertex-coloured meshes with three shared materials. | No asset pipeline, about one draw call per building, and still exportable to glTF. |
| 6 | The map is a **ring of six districts around Matanga Hill**, with three toll gates. | Every trade becomes a route decision: the short way with a toll, or the long way without. |
| 7 | Steam build uses **Electron**, not Tauri. | Electron ships the same Chromium we test on. Tauri uses each system's own web view, and developers report the Steam overlay does not attach to it on Windows ([discussion](https://github.com/MicrosoftEdge/WebView2Feedback/discussions/4019)). |

## 2. Platform: browser or Steam

### 2.1 What `tibo.dog` actually does

Read from its live page on 2026-12-16:

- The URL is the game. No download, no account, 27 languages.
- The first mode is a deliberately short "Story". Longer modes come after it.
- Its page carries a `twitter:card=player` tag at **480×480**, so the game is meant to play inside an X post.

The first two are free for us to copy. The third has a catch: X requires HTTPS and its own approval before a player card renders ([X docs](https://developer.x.com/en/docs/x-for-websites/cards/overview/player-card), [Brightcove's note on whitelisting](https://studio.support.brightcove.com/social/general/sharing-videos-twitter-player-cards.html)). I found no current statement of how long approval takes. **Build for a 480×480 frame from day one, apply early, and do not make launch depend on it.**

### 2.2 Trade-offs

| | Browser | Steam |
|---|---|---|
| Time from seeing it to playing it | Seconds | Store page, install, launch |
| Spread | Any link, any chat | Wishlists, festivals, store algorithm |
| Money | Weak: tips or a "full version" link | Strong: people expect to pay. Valve takes [about 30%](https://presskit.gg/field-guides/how-much-does-steam-take) |
| Entry cost | Domain and static hosting | [$100 per app](https://partner.steamgames.com/doc/gettingstarted/appfee), recoupable after $1,000 adjusted gross revenue |
| Session shape | One 10–15 minute run | Multi-hour depth expected |
| Updates | Instant | Builds and review |
| Saves | Can be wiped, and may be blocked inside an embed | Local files and Steam Cloud |
| Reviews risk | None | A thin game collects bad reviews permanently |

### 2.3 Recommendation

**Ship the browser game first.** A 12-minute run with four endings is the right size for a link and too thin for a paid Steam page. The browser version also works as the free demo that sells the Steam version.

Start the Steam build only when the browser game meets both of these (proposed thresholds, adjust once real data exists):

- at least 25% of players who finish Day 1 reach an ending, and
- at least 20% of players who reach an ending start another run.

What Steam adds later is content, not a rewrite: a 60-day campaign, more goods and districts, guild rivals, achievements and cloud saves.

### 2.4 The platform seam

Only this interface differs between builds. Nothing else may touch `localStorage`, `location` or Steam.

```ts
// src/engine/platform.ts
export interface Platform {
  readonly kind: 'web' | 'steam';
  load(key: string): Promise<string | null>;
  save(key: string, json: string): Promise<void>;
  share(card: { text: string; url: string; png?: Blob }): Promise<'shared' | 'copied' | 'failed'>;
  unlock(achievement: string): void; // no-op on web
}
```

The web version wraps every `localStorage` call in `try/catch` and falls back to memory, because storage can throw inside a third-party iframe.

**The share loop.** Each run starts from a seed. `?seed=1509` replays the same market, and a daily seed gives everyone the same city. The ending screen shares one line, for example: *"Day 20. A seat among the Eight. 4,310 panam. Beat my market: …?seed=1509"*.

A seed and its command list replay identically on one browser engine. `Math.exp` and `Math.cos` may differ in the last digit between engines, so do not build a server-verified leaderboard on replays without first replacing those calls.

## 3. Look and feel

### 3.1 The one big idea

**The game opens on the museum table.** The title screen shows the whole valley as a scale model on a plinth, like the one in Kamalapura. Press start, and the camera drops into the model, down to Hampi Bazaar in 1505, where you are standing. The map screen is the same shot in reverse. This makes the diorama the identity of the game, and it reuses one scene for title, map and play.

### 3.2 Camera

| Setting | Value |
|---|---|
| Type | `PerspectiveCamera`, **fov 18°**. Near-orthographic, with a trace of parallax that sells the miniature |
| Angle | Pitch **40°** above the ground, yaw fixed at 0. At 48° the view was mostly roofs |
| Distance | 76 units in play, about 380 for the table view (more in portrait) |
| Follow | Critically damped, about 0.15 s, with 2 units of look-ahead in the walking direction |
| Establishing shot | 1.2 s tilt to the district's landmark on first visit only. Any key skips it |

**Screen-up is geographic west; screen-right is north.** That turns Hampi Bazaar into a street you walk *up*, with the Virupaksha gopuram at its head, and puts the Tungabhadra along the right edge. All six districts keep their true neighbours. Show a small compass on the map so nobody is misled.

The camera never rotates, so roofs and front (+Z) faces are what players see. Model detail belongs there.

**Hidden player.** When a building covers the trader, show a small gold pointer above the head, through the building. `world.ts` casts a ray from the head toward the camera ten times a second to decide. Never tint or overdraw the character: an earlier vermilion silhouette bled through the model's own overlapping parts.

### 3.3 Where each influence shows up

| Source | What we take |
|---|---|
| Pokémon (GameBoy) | Fixed camera, one-button interaction, a "!" over anyone with something to say, dialogue typed into a box at the bottom |
| Stardew Valley | A day that visibly runs out, an end-of-day ledger that slides in, warm earthy colour |
| ASI valley model | Terracotta boulder ridges, verdigris valley floor, pale snaking walls, golden gopurams as beacons |

The 3D world renders smooth at full resolution. The **UI** carries the pixel look: hard 3-step borders, no blur, no rounded corners, parchment on sandstone. Do not pixelate the 3D view in the prototype, because low-resolution rendering shimmers as the camera moves.

### 3.4 Light as the clock

Each day has four **watches**. Moving between districts spends one, and light follows the watches left:

| Watches left | Time | Sun | Sky |
|---|---|---|---|
| 4 | Dawn | low, `#ffd2a0` | `#f7dcb0` |
| 3 | Noon | high, `#fff4e0` | `#e6cfa0` |
| 2 | Afternoon | `#ffe2b0` | `#efc98f` |
| 1 | Dusk | low, `#ff9a5c` | `#d98a5f` |
| 0 | Night | `#8fa0d8`, dim | `#2c2f4a`, lamps on (`MAT.glow.emissiveIntensity = 2`) |

Standing still never costs time. Reading, pricing and thinking are free, which keeps it cozy while the calendar stays tense.

Each era also shifts the palette. Era I is dusty and half-built. Era II is saturated, with festival banners. Era III is smoke-hazed and desaturated by 25%, with shuttered stalls.

### 3.5 Controls

| Action | Keyboard | Touch | Gamepad |
|---|---|---|---|
| Walk (7 units/s) | WASD or arrows | Drag anywhere | Left stick |
| Interact, advance dialogue | E, Space or Enter | Tap the prompt | A |
| Map and fast travel | M | Map button | Y |
| Ledger | L | Ledger button | X |
| Back | Esc | ✕ | B |

### 3.6 Screens

All screens must work at **480×480** and at 360×640 portrait, with touch targets of at least 44 px.

- **HUD (always on).** Top left: day, era year, four watch pips. Top right: cash, net worth, Maryada. Bottom: the interaction prompt. A red debt tag shows `Hundi 295 · due in 2 days` whenever there is a loan.
- **Trade panel.** One row per good: price here, an arrow against the usual price, what you paid, stock, and −/+ with hold-to-repeat and "max". The price moves as you buy, so players can watch themselves move the market.
- **Map.** The table view, with the last price you saw in each district and how many days old it is. **Never show live prices for a district the player is not in.** Old information is part of the game.
- **Gate dialogue.** The toll, then three choices: *Pay*, *Night road*, *Turn back*.
- **Ledger (end of day).** Income, costs, interest, spoilage, net worth, and any new Ledger Insight.
- **Dialogue box, ending card, pause and settings.**

## 4. Simulation (`src/sim/`)

The complete, tested kernel is in Appendix A. This section explains the rules.

### 4.1 One write path

The UI calls `dispatch(state, command)`, which changes the state and returns a list of events. UI, world and audio react to those events. They never edit state themselves.

```ts
const events = dispatch(state, { t: 'buy', good: 'pepper', qty: 10 });
for (const e of events) { ui.onEvent(e); world.onEvent(e); audio.onEvent(e); }
```

Two rules for the UI:

- It must never reveal `state.rumour.willHappen`. The player only learns the rumour.
- A `refused` event always carries a reason. Show it in words: "Your pack is full", not a dead button.

### 4.2 The calendar

Money is in **panam**. A run is 28 days, and each day stands for a remembered market day, not a calendar day. Show the year on the era cards.

| Era | Days | Years | What changes |
|---|---|---|---|
| I. Before the crown | 1–7 | 1505–1509 | Start with 320 panam, of which **240 is borrowed**. It is due on Day 7 |
| II. The golden age | 8–20 | 1509–1529 | Foreign goods, royal demand, Mahanavami festival on Days 18–20, **court on Day 20** |
| III. The long dusk | 21–28 | 1530–1565 | Everyday demand falls 8%, gems and horses rise 10%. **Messer Ferraro's ship takes passengers Days 21–25.** Talikota on Day 28 |

The opening loan matters. The player starts with almost nothing of their own, Era I has a built-in deadline, and debt is taught by owing it.

### 4.3 The ring

```
        Krishna ───────── Hampi Bazaar
           │                   │
      Pan Supari    Matanga  Soolai
           │         Hill      │
      [Domed Gate]      [Talarigatta Gate]
           │                   │
        Moorish ─[Bhima's]─ Vitthala
```

The eastern, foreign-facing half lies behind the gates. Imports are cheap there and dear at the Royal Centre, so the toll sits exactly on the most profitable routes.

| Good | Cheapest | Dearest | Character |
|---|---|---|---|
| Betel | Krishna | Pan Supari | Best early margin. A quarter rots each night |
| Pepper | Hampi | Vitthala | Safe bulk trade. The first lesson |
| Textile | Krishna | Moorish | Safe bulk trade. Needs a cart |
| Porcelain | Moorish | Pan Supari | The best cart cargo. Some breakage |
| Gems | Soolai | Vitthala | Weightless and volatile. Needs 20 Maryada |
| Warhorses | Vitthala | Pan Supari | Highest value. Eat 10 panam a day each. Needs 30 Maryada and a cart |

### 4.4 Prices

Each price is a normal level for that district, multiplied by a temporary deviation `x`:

```
price = base × district multiplier × era demand × exp(x)
each night:   x ← 0.78·x + noise + event shock
each unit bought:  x ← x + impact       each unit sold:  x ← x − impact
you buy at price × 1.02 and sell at price × 0.98
```

So shocks fade over a few days, and dumping 60 bolts of cloth on one bazaar ruins your own price.

**Rumours.** On 45% of nights a rumour spreads about tomorrow. It is true three times in four. Acting on it is a bet.

| Event | Effect |
|---|---|
| Monsoon flood | Betel +45% (log) everywhere |
| Malabar convoy | Pepper −35% at Hampi and Soolai |
| Portuguese galleon at Bhatkal | Horses −35% at Vitthala and Moorish |
| Portuguese pepper bid | Pepper +40% at Vitthala |
| Deccan skirmish | Horses +40% at the Royal Centre |
| Royal preemption | The crown sets the horse price: −30% everywhere |
| Ming cargo glut | Porcelain −35% at Moorish |
| Golconda find | Gems −35% at Soolai |
| Coromandel cyclone | Textiles +35% everywhere |
| Flight to gems (Era III) | Gems +30% everywhere |

### 4.5 Costs, credit, name and crime

- **Travel** costs one watch per ring step, whether walked or fast-travelled. Fast travel unlocks for any district already visited.
- **Sunka toll** at each gate: 2 panam plus 2% of cargo value, reduced by up to 40% with high Maryada.
- **Night road** skips the toll. The chance of being caught starts at 30% and rises 12 points per point of heat. If caught, you lose the cargo, 20 Maryada and a fine of half the cargo's value (at least 60).
- **Carts.** Backpack (20 load), handcart (160 panam, 60 load), ox-cart (600 panam, 160 load). Carts also set how many gems and horses you can move, and raise pay for a shift of work by 8 and 18 panam.
- **Hundi.** Borrow up to your net worth × (0.5 + Maryada/100). Interest is 3% a day, compounding, due in 5 days. Default sells your goods at 70% of base value, then your carts, and costs 25 Maryada. After two defaults nobody lends to you.
- **Maryada (0–100).** +1 for a day with a profitable sale, +5 for a delivered guild contract, +6 for a loan repaid after at least 3 days, +6 for endowing a tank or temple (50 panam, doubling each time). A missed contract costs 8.
- **Guild contracts.** One on the board, refreshed every two days or when taken. Pays 15% over the normal price at the destination within three days.

**When the money runs out.** If debts or daily costs cannot be covered even after selling everything, the trader is *destitute*. Trading stops, and each day offers two choices:

| Choice | Result |
|---|---|
| Carry loads as a porter | 18 panam. Three or four days to get back on your feet |
| Take the night road for a smuggler | At least 45% chance of capture and **banishment**. Otherwise 140 panam at once, and more heat |

List the honest choice first. That makes Ending 1 a temptation the player gives in to, not a game-over screen.

### 4.6 The four endings

`dispatch` is the only place an ending is set, and once set it is final. The checks read current state only.

| Ending | Exact trigger | Player's role |
|---|---|---|
| **1. Banished** | Caught on the smuggler's run while destitute, **or** caught on the night road and unable to pay the fine | Chose the crime |
| **4. One of the Eight** | Day 20, at Pan Supari, net worth ≥ **5,500**, Maryada ≥ **50**, no debt, no heat, and accepts | Must be ready on one known day |
| **3. Vesuvius** | Days 21–25, at Vitthala, net worth ≥ **2,500**, Maryada ≥ **30**, no debt, and accepts | Invited, and may refuse |
| **2. Chandragiri** | Day 28 ends with no other ending | Everyone still in the city |

No run can stall: the day counter always reaches 28. A rich player who refuses both offers still flees, with a different closing paragraph. The HUD shows progress toward the seat from Day 8 and toward the voyage from Day 21, so neither ending depends on a hidden number.

**Measured balance.** Automated players of different skill, 2,000 seeds each, using the Appendix A constants:

| Player | Banished | Chandragiri | Vesuvius | The Eight | Median net worth, Day 20 |
|---|---|---|---|---|---|
| Reckless gambler and smuggler | 100% | 0% | 0% | 0% | – |
| Novice (mostly guessing) | 33% | 66% | 1% | 0% | 47 |
| Casual | 12% | 42% | 37% | 9% | 908 |
| Good | 3% | 14% | 39% | 44% | 3,834 |
| Expert | 3% | 9% | 28% | 60% | 5,115 |

Each system matters. Starting from the "Good" player: without carts, seats fall from 44% to 1%; without reputation, to 0%; without further loans, to 37%.

Two exploits turned up in testing and are fixed, with regression tests:

1. Selling used the price *before* its own impact, so buying and selling on the spot made free money on a third of attempts.
2. Borrowing and repaying at once farmed unlimited Maryada. Reputation now needs the loan held for 3 days.

**Main balance risk: new players.** The novice bot goes destitute in 82% of runs. Bots cannot read a tutorial, so real players should do better, but test this first. If it is too harsh, lower `startLoan` from 240 to 200 before touching anything else.

### 4.7 Opening minutes

Script Day 1 so the first trade succeeds. Gauramma Settiti, the guild elder, says: *"Pepper is cheap here. Beyond the Talarigatta Gate they pay half again as much."* The player buys pepper, walks to Soolai, pays a first toll, sells at Vitthala, and earns the first insight. Target: **first profit within 90 seconds of pressing start.**

**Who speaks.** Names and voices come from the research document, §4.2.

| Model | Character | Place | Job in the prototype |
|---|---|---|---|
| `npc_guild_elder` | Gauramma Settiti | Hampi Bazaar | Tutorial, hundi, contracts, cart upgrades, endowments |
| `npc_royal_guard` | One of Timmanna's men | Pan Supari | Tolls, crime and banishment |
| `npc_scholar_poet` | Allasani Peddana | Pan Supari | Explains the council seat from Day 8, and offers it on Day 20 |
| `npc_persian` | Khwaja Mir Hasan | Moorish Quarter | Hundi, rumours |
| `npc_portuguese` | Duarte Vaz | Vitthala | Horses and their licence |
| `npc_italian` | Messer Ferraro | Vitthala | Buys pepper and gems; offers the voyage on Days 21–25 |

### 4.8 Ledger Insights

Each is earned once, at the moment the player lives through it. Show two sentences, then an optional "more". Never interrupt a trade; show it when the panel closes.

| Insight | Fires when | Text |
|---|---|---|
| Spatial arbitrage | First profitable sale | "The pepper did not change. The place did. You were paid for closing the distance." |
| Liquidity vs solvency | Worth more than you owe, but cannot pay a toll or the day's costs | "You are rich in cloth and cannot buy dinner. Wealth you cannot spend today is not cash." |
| Leverage and the debt spiral | Third night of a loan | "The hundi grew while you slept. Borrowing multiplies whatever you do next, good or bad." |
| Comparative advantage | Profit made in three different goods | "Every load of betel is a load of silk you did not carry. The true cost is the better trade you gave up." |
| Monopoly and preemption | The crown fixes the horse price | "One buyer, and he owns the army. A price is only free when someone else may bid." |
| Carrying cost | First spoilage | "Stock is not savings. It rots, eats and breaks while it waits for a better price." |
| Asymmetric information | A rumour proves false | "Someone knew that ship was not coming. Ask who gained from your believing it." |
| Social capital | Maryada reaches 20 and the gem guild admits you | "No coin bought this door. Kept promises did." |

### 4.9 History the player should be able to trust

The game teaches, so it must mark where it bends the record. Put a short "What really happened" note on each ending card, and use only claims tagged **[H]** in the research document.

| Story beat | The record | How we handle it |
|---|---|---|
| **Vesuvius kills the trader** in the 1530s | Pompeii was buried in AD 79. Vesuvius had its next great eruption in 1631. But in **1538** [Monte Nuovo erupted](https://en.wikipedia.org/wiki/Monte_Nuovo) near Naples, and about 24 people died climbing the new cone | Keep Vesuvius, as requested, with the research document's card: "Chroniclers record no eruption of Vesuvius that year. The chroniclers were not standing where you were." The note then tells the true story of 1538. Era III covers that year, so moving the scene to Monte Nuovo would make it accurate with a text-only change |
| **Eight advisors** | Krishnadevaraya's famous Eight, the Ashtadiggajas, were Telugu **poets** | Call the seat "the Council of Eight", present it as our invention, and let the Scholar-Poet mention the real Eight |
| **Flight to Chandragiri** after Talikota | The court first moved to Penukonda, and to Chandragiri some decades later | The closing text goes "by way of Penukonda" |
| **One trader, 1505–1565** | A sixty-year career | The trader begins at about fourteen and ends white-haired. Use three portraits, one per era |
| Monuments all standing in 1505 | Several, including the Krishna Temple and Achyutaraya's temple, came later | Accept in the prototype. Later, reveal them under scaffolding by era |

## 5. 3D Model Contract (Agents A and B)

**Agents: this section is complete on its own.** Read it, then your table. Do not change any file you do not own. If the contract seems wrong, say so in your report instead of working around it.

### 5.1 Ownership

| Who | May write | Exports |
|---|---|---|
| **Agent A** | `src/models/monuments.ts`, `src/models/landscape.ts` | `MONUMENTS`, `LANDSCAPE` |
| **Agent B** | `src/models/market.ts`, `src/models/characters.ts` | `MARKET`, `CHARACTERS` |
| Lead | Everything else, including `types.ts`, `palette.ts`, `kit.ts`, `catalog.ts`, `placeholder.ts`, `index.ts` and all tests | |

The four agent files already exist and return grey boxes that satisfy the contract. Replace them one model at a time. The game keeps running throughout, and each agent's tests are independent of the other's.

Private helper functions stay inside your own file. Agent B may call its own `warhorse` builder from `stall_horse`; neither agent imports from the other.

### 5.2 Hard rules

| Rule | Requirement |
|---|---|
| Units | 1 unit ≈ 1 metre, stylised. A person is **1.7** tall with a head about 0.5 wide |
| Axes | Right-handed, **+Y up, front faces +Z** (toward the camera) |
| Pivot | Root at the footprint's centre on the ground, `(0, 0, 0)`. Root transform stays identity. The world places and rotates it |
| Bounds | Geometry stays inside `w × d × h` from the catalog (tolerance 0.05), touches the ground, and fills at least 60% of each axis in at least one variant |
| Below ground | Only `stepped_tank`, down to −2.6. The world cuts the hole |
| `player_trader` | Pivot is at the **trader's** feet. The cart trails behind, toward −Z |
| Colour | Only `PAL` keys. No hex literals, no textures |
| Materials | Only `MAT.solid`, `MAT.glow`, `MAT.water`, chosen with `mat:` on a primitive. Never create a material |
| Shading | Flat, from `Kit`. Do not set `flatShading` |
| Shadows | `Kit` sets them: `solid` casts and receives, `water` receives, `glow` does neither |
| Meshes | At most 3 on the root, one per material. `instanced` models must be exactly one mesh |
| Triangles | Within `maxTris`. It is a ceiling, not a target |
| Randomness | Only `rng(opts.seed)` from `kit.ts`. Never `Math.random` or `Date`. Same seed and variant must give identical geometry |
| Environment | No DOM, no canvas, no loaders, no async. It must run in Node |
| Lights | None. Use `MAT.glow` for lamps; the world lights them at night |
| glTF | These rules keep every model exportable with `GLTFExporter`. Checked on a grey-box model: names, parts and colours survive |

**Walkable gaps.** Where the catalog gives several colliders, the space between them is a path the player walks. Keep it clear of geometry from y = 0 to y = 2.6.

**Detail budget.** The camera looks down at 40° and never turns. Spend triangles on roofs, parapets and the +Z face. Keep the back and the underside plain. Make features chunky: nothing thinner than 0.08, because it will flicker.

### 5.3 Animated parts

A *part* is a named child the engine rotates. Build it around its own joint and attach it with `kit.part(name, partKit, { x, y, z })`.

| Part | Joint at | Note |
|---|---|---|
| `armL`, `armR` | Shoulder | Hangs toward −Y at rest |
| `legL`, `legR`, `legFL`… | Hip | Hangs toward −Y at rest |
| `head` | Base of the neck | Hats and turbans belong here |
| `body` | Hips | Torso and clothing |
| `hand` | Palm of the right hand | Empty marker. Use `kit.anchor` |
| `cargo` | Cart bed or pack | The engine scales it in Y from 0.2 to 1 with the load |
| `wheelL`, `wheelR` | Axle | Also add these to the cart variants of the trader. The engine spins them around X |

L is the character's own left, which is **+X** when it faces +Z. All parts are direct children of the root. The engine animates with rotation only; a **negative** X rotation swings a hanging limb forward. Ship the rest pose, and do not write animation code.

### 5.4 The kit

Chain primitives, then call `finish(id)`. Boxes, cylinders, cones, domes and prisms stand on their own base, so `y` means "what it stands on".

```ts
import { Kit, rng } from './kit.ts';

const moorish_watchtower: ModelBuilder = () => {
  const k = new Kit();
  k.cyl(1.7, 2, 0.6, 'dressedStone', {}, 8);
  k.cyl(1.35, 1.5, 4.6, 'plaster', { y: 0.6 }, 8);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    k.box(0.5, 0.9, 0.12, 'ink', { x: Math.sin(a) * 1.36, z: Math.cos(a) * 1.36, y: 3.4, ry: a }); // dark openings
  }
  // …balcony, upper stage, dome…
  return k.finish('moorish_watchtower');
};
```

This snippet shows the style only. The finished tower must fill its catalog bounds.

Paint openings as thin dark (`ink`) panels instead of cutting them. Make foliated arches with `prism`, using an outline of 9 to 13 points.

### 5.5 Done means

```
npm run typecheck
node --test test/models-a.test.ts     # Agent A
node --test test/models-b.test.ts     # Agent B
```

Both commands pass, no model in your files still uses `placeholder`, and each model is recognisable from its silhouette alone. Look at it at `?view=gallery&id=<model id>` (a lead task in M1), or temporarily with `?view=map`.

Build in the order of your table. The first rows are on screen first.

### 5.6 Agent A: what to build

Sizes, budgets and parts are in `catalog.ts`. Heights below are measured from the ground.

**`monuments.ts`**

| Model | Build it like this |
|---|---|
| `gopuram_virupaksha` | The beacon of the game. Two-storey `dressedStone` base to y 4.5, with a 3-wide gateway along Z and a lintel above y 3. Then nine shrinking storeys, alternating `ochre` and `ochreLight`, each with a row of small box shrines and a dark centre niche. Cap with a barrel vault (`prism`, ridge along X) and a row of `gold` finials |
| `stone_chariot` | Granite shrine on a carved plinth. Four wheels as parts: 12-sided discs with a raised hub and petal rim. Two small elephants pull at the +Z end. Pillared porch and a short stepped tower |
| `lotus_mahal` | `plaster`. Plan of a square with stepped-in corners. Two storeys of deep foliated arches, a wide sloping eave between them, and **nine stepped pyramidal towers** on top, the centre one highest |
| `elephant_stables` | Long `plasterShade` block with **eleven** arched doorways on +Z and eleven roof forms in a symmetrical rhythm: smooth, ribbed and stepped domes, with a raised square tower at the centre |
| `mahanavami_dibba` | Three stacked square platforms in `granite` and `schist`, with carved bands as thin contrasting courses. Steep stair on the +Z side. A `throne` part under a small `vermilion` canopy on top |
| `stepped_tank` | `schist` rim at y 0 to 0.5. Five square terraces descend to −2.6, with small pyramid stairs repeated on every tier. That zigzag pattern is the point of the model. `water` surface at about −2.2 |
| `aqueduct` | A row of rough stone uprights carrying a U-shaped channel along X, with a `water` strip inside |
| `nine_domed_mosque` | `plaster` hall, three open arches on +Z, a grid of **3 × 3** low domes, a thin parapet with corner finials |
| `moorish_watchtower` | Octagonal. Plain shaft, a balcony on brackets at about y 5.5, an arched lookout stage, a ribbed dome, a `gold` finial |

**`landscape.ts`**

| Model | Build it like this |
|---|---|
| `boulder_ridge` | 14–20 huge rounded boulders (`ball`, non-uniform scale), stacked and *balanced*, with gaps between them. Mix `granite`, `graniteRust` and `graniteLight`, darkest at the base. Variants: `a` long and low, `b` twin peaks, `c` one leaning monolith on top |
| `boulder_cluster` | 4–6 boulders. Also used as the rock wall between districts, so fill the footprint |
| `boulder_single` | One `ball` at detail 1, squashed, with its base on the ground |
| `tree_palm` | Leaning trunk of 4–5 segments, 8 drooping fronds, a cluster of coconuts |
| `tree_banyan` | Wide, flat canopy of 5–7 merged balls, thick trunk, aerial roots as thin columns |
| `tree_banana` | Short stem, 6 broad paddle leaves, one hanging bunch |
| `coracle` | Round basket boat of `wood` and `woodDark`, about 12-sided, low and wide with a rolled rim. `paddle` part leaning over the edge |

### 5.7 Agent B: what to build

**`market.ts`**

| Model | Build it like this |
|---|---|
| `bazaar_mandapa` | The module that forms every street. Two storeys of plain square granite pillars, 4 bays along X, open on +Z, flat slab roof with an overhanging edge, raised plinth. **The ends must be flush at x = ±4** so copies join without a gap. `weathered` drops a pillar and tilts a slab |
| `stall_*` (shared) | Plinth, four poles, a striped awning sloping toward +Z, and a `counter` part at y 0.9 loaded with goods. Build one private `stallFrame()` and vary the cloth and goods. **Awning colour identifies the stall from above** |
| `stall_spice` | `vermilion` / `cream` awning. Open sacks with heaps of `pepper` and `turmeric`, a hanging scale |
| `stall_gem` | `indigo` / `gold`. Low cloth-covered table, trays of `gemRed` and `gemCyan` octahedra, an iron strongbox |
| `stall_porcelain` | `porcelainBlue` / `cream`. Tall blue-and-white vases, stacked bowls, two rolls of silk |
| `stall_textile` | `indigo` / `turmeric`. Bolts stacked by colour, lengths of cloth hanging from the rail |
| `stall_betel` | `betelGreen` / `cream`. Fanned stacks of leaves, bowls of areca nut, brass tray |
| `stall_horse` | Corral with `wood` rails, straw floor, water trough, canvas lean-to, and two horses as parts `horseA` and `horseB` |
| `gateway_zigzag` | The S-bend is fixed by the six colliders in the catalog: enter at the right of the front face, leave at the left of the back face, 3 wide throughout, **no roof over the passage**. Walls in front of z = 0 stay **under 4.5 tall** so the camera can see in; only the rear half rises to 8. `barrier` is a toll pole across the front opening. Variants: `talarigatta` has a pillared stone upper storey, `domed` a large plaster dome on the rear block, `bhima` massive plain walls with corbelled brackets |
| `wall_segment` | Wedge-fitted granite blocks with crenellations, **flush at x = ±4** |
| `guild_hall` | Pillared porch, carved `wood` doors (`door` part, hinged at one edge), tiered tile roof, a hanging scales sign |
| `warehouse` | Thick plaster walls, small high windows, wide plank `door`, sacks and jars by the wall |

**`characters.ts`**

Build one private `person()` helper for the body, then dress it. Big head, short limbs, no facial detail beyond two `ink` eyes. Each must be recognisable at 60 pixels tall, so the silhouette and one strong colour do the work.

| Model | Silhouette and colour |
|---|---|
| `player_trader` | `cream` dhoti, **`vermilion` turban**, the only vermilion headwear in the game. `backpack`: cloth bundle as `cargo`. `handcart`: two-wheeled cart held behind. `oxcart`: the trader leads one `ox`, humped and long-horned, drawing a tall-wheeled cart |
| `npc_guild_elder` | Gauramma Settiti, an older woman. Wide `turmeric` sari, white hair in a low bun, ledger in the left hand |
| `npc_portuguese` | Black doublet, puffed breeches, flat wide hat with a feather, beard |
| `npc_italian` | Long `rose` coat, soft cap, rolled map in hand |
| `npc_persian` | Tall white turban, floor-length `verdigris` robe, sash |
| `npc_royal_guard` | Conical cap, round shield, spear (inside 2.1 high), `indigo` sash |
| `npc_scholar_poet` | Bare shoulder, white upper cloth, palm-leaf manuscript held open |
| `warhorse` | Arched neck, high tail, `vermilion` saddlecloth with `gold` trim. `bay` uses `horseBay`, `grey` uses `horseGrey` |

### 5.8 Contract files

Created by the lead before either agent starts. Agents read them and do not edit them.

<!-- file: src/models/types.ts -->
```ts
import type { Group } from 'three';

export type ModelOwner = 'A' | 'B';

export type MonumentId =
  | 'gopuram_virupaksha' | 'stone_chariot' | 'lotus_mahal' | 'elephant_stables' | 'mahanavami_dibba'
  | 'stepped_tank' | 'aqueduct' | 'nine_domed_mosque' | 'moorish_watchtower';
export type LandscapeId =
  | 'boulder_ridge' | 'boulder_cluster' | 'boulder_single'
  | 'tree_palm' | 'tree_banyan' | 'tree_banana' | 'coracle';
export type MarketId =
  | 'bazaar_mandapa' | 'stall_spice' | 'stall_gem' | 'stall_horse' | 'stall_porcelain' | 'stall_textile'
  | 'stall_betel' | 'gateway_zigzag' | 'wall_segment' | 'guild_hall' | 'warehouse';
export type CharacterId =
  | 'player_trader' | 'npc_portuguese' | 'npc_italian' | 'npc_persian' | 'npc_guild_elder'
  | 'npc_royal_guard' | 'npc_scholar_poet' | 'warhorse';
export type ModelId = MonumentId | LandscapeId | MarketId | CharacterId;

/** Axis-aligned box on the ground plane in model space: centre x/z, full width/depth. */
export interface ColliderBox { x: number; z: number; w: number; d: number }

export interface ModelMeta {
  readonly id: ModelId;
  readonly owner: ModelOwner;
  readonly label: string;
  /** Full extents in world units: x, z, and height above y = 0. Geometry must stay inside. */
  readonly w: number; readonly d: number; readonly h: number;
  /** How far geometry may reach below y = 0 (only stepped_tank is > 0). */
  readonly below: number;
  /** z of the footprint's centre relative to the pivot. 0 for everything except player_trader (cart trails behind). */
  readonly originZ: number;
  readonly maxTris: number;
  /** First entry is the default variant. */
  readonly variants: readonly string[];
  /** Solid ground areas. An empty array means walk-through. */
  readonly colliders: readonly ColliderBox[];
  /** Named Object3D children that must exist (animated parts and attachment points). */
  readonly parts: readonly string[];
  /** Root must hold exactly one mesh so the world can draw it with InstancedMesh. */
  readonly instanced: boolean;
}

export interface BuildOptions { seed?: number; variant?: string }
export type ModelBuilder = (opts?: BuildOptions) => Group;
export type BuilderMap<K extends ModelId> = { readonly [P in K]: ModelBuilder };
```

<!-- file: src/models/palette.ts -->
```ts
/** The only colours models may use. Values are sRGB hex. Sampled from the ASI valley model notes. */
export const PAL = {
  // granite and earth
  graniteLight: 0xd9a877, granite: 0xc07f52, graniteRust: 0xa35d3a, graniteDark: 0x6e5347,
  dressedStone: 0xb9ac9a, schist: 0x4a4e55, sand: 0xe6cfa0, road: 0xd8b483, earth: 0x9a6a43,
  // sacred and civic masonry
  ochre: 0xe0a13a, ochreLight: 0xf2c96b, ochreDark: 0xb0722a, plaster: 0xf3e6c8, plasterShade: 0xd9c49c,
  terracotta: 0xc4603a, gold: 0xf5c542,
  // water and vegetation
  verdigris: 0x3fa796, paddy: 0x7dbb6a, leaf: 0x4f8f4a, leafDark: 0x2f6444, river: 0x2d7f9d, canal: 0x1f5f8b, trunk: 0x7a5236,
  // cloth, goods, people
  vermilion: 0xd6402b, indigo: 0x2f3f8f, turmeric: 0xf0b429, betelGreen: 0x5fa83c, rose: 0xd9688a, cream: 0xfff4dc,
  porcelainBlue: 0x3b6fb6, pepper: 0x3a2c28, gemRed: 0xc2183c, gemCyan: 0x66d9e8,
  wood: 0x8a5a33, woodDark: 0x5b3a22, iron: 0x3d4148, ink: 0x2a1d18,
  skin1: 0x8d5a3a, skin2: 0xa9714b, skin3: 0xdca27a, horseBay: 0x7b4526, horseGrey: 0xcfc7bd, ox: 0xeadfca,
} as const;
export type PalKey = keyof typeof PAL;
```

<!-- file: src/models/kit.ts -->
```ts
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { PAL } from './palette.ts';
import type { PalKey } from './palette.ts';

/** The only three materials in the game's models. Colour lives in vertices, so models merge to ~1 draw call. */
export const MAT = {
  solid: new THREE.MeshStandardMaterial({ name: 'solid', vertexColors: true, roughness: 0.92, metalness: 0 }),
  glow: new THREE.MeshStandardMaterial({ name: 'glow', vertexColors: true, emissive: 0xffb45a, emissiveIntensity: 0, roughness: 1 }),
  water: new THREE.MeshStandardMaterial({ name: 'water', vertexColors: true, roughness: 0.25, transparent: true, opacity: 0.88 }),
};
export type MatKey = keyof typeof MAT;

/** Rotation is Euler XYZ in radians; scale is uniform or [x, y, z]. Position is the primitive's own anchor (below). */
export interface At { x?: number; y?: number; z?: number; rx?: number; ry?: number; rz?: number; s?: number | [number, number, number]; mat?: MatKey }

export function rng(seed = 1): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Collects primitives and bakes them into one flat-shaded, vertex-coloured mesh per material.
 * box / cyl / cone / dome / prism are anchored at their BASE centre, so y is "what it stands on".
 * ball and geom are anchored at their own origin.
 */
export class Kit {
  private buckets = new Map<MatKey, THREE.BufferGeometry[]>();
  private kids: THREE.Object3D[] = [];

  box(w: number, h: number, d: number, c: PalKey, at: At = {}): this {
    return this.geom(new THREE.BoxGeometry(w, h, d).translate(0, h / 2, 0), c, at);
  }
  /** Radius top, radius bottom. seg 4–12. */
  cyl(rt: number, rb: number, h: number, c: PalKey, at: At = {}, seg = 8): this {
    return this.geom(new THREE.CylinderGeometry(rt, rb, h, seg).translate(0, h / 2, 0), c, at);
  }
  cone(r: number, h: number, c: PalKey, at: At = {}, seg = 8): this {
    return this.geom(new THREE.ConeGeometry(r, h, seg).translate(0, h / 2, 0), c, at);
  }
  /** Half sphere sitting on y, height = r * squash. */
  dome(r: number, c: PalKey, at: At = {}, squash = 1, seg = 10): this {
    return this.geom(new THREE.SphereGeometry(r, seg, 4, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, squash, 1), c, at);
  }
  /** Faceted ball; detail 0 or 1. Use non-uniform s and rng rotation for boulders. */
  ball(r: number, c: PalKey, at: At = {}, detail = 1): this {
    return this.geom(new THREE.IcosahedronGeometry(r, detail), c, at);
  }
  /** Extrudes an XY outline (metres, y up, base at y = 0) along Z by d, centred on z. For arches, gables, awnings. */
  prism(outline: readonly (readonly [number, number])[], d: number, c: PalKey, at: At = {}): this {
    const shape = new THREE.Shape(outline.map(([x, y]) => new THREE.Vector2(x, y)));
    return this.geom(new THREE.ExtrudeGeometry(shape, { depth: d, bevelEnabled: false }).translate(0, 0, -d / 2), c, at);
  }
  geom(g: THREE.BufferGeometry, c: PalKey, at: At = {}): this {
    const flat = g.index ? g.toNonIndexed() : g;
    for (const k of Object.keys(flat.attributes)) if (k !== 'position') flat.deleteAttribute(k);
    const s = typeof at.s === 'number' ? ([at.s, at.s, at.s] as const) : (at.s ?? ([1, 1, 1] as const));
    flat.applyMatrix4(new THREE.Matrix4().compose(
      new THREE.Vector3(at.x ?? 0, at.y ?? 0, at.z ?? 0),
      new THREE.Quaternion().setFromEuler(new THREE.Euler(at.rx ?? 0, at.ry ?? 0, at.rz ?? 0)),
      new THREE.Vector3(...s),
    ));
    flat.computeVertexNormals();
    const col = new THREE.Color(PAL[c]); // sRGB hex -> linear working space
    const n = flat.getAttribute('position').count;
    const arr = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) col.toArray(arr, i * 3);
    flat.setAttribute('color', new THREE.BufferAttribute(arr, 3));
    const key = at.mat ?? 'solid';
    this.buckets.set(key, [...(this.buckets.get(key) ?? []), flat]);
    return this;
  }
  /** Adds a named, independently movable child. Build it around its own joint at (0,0,0). */
  part(name: string, kit: Kit, at: At = {}): this {
    const g = kit.finish(name);
    g.position.set(at.x ?? 0, at.y ?? 0, at.z ?? 0);
    g.rotation.set(at.rx ?? 0, at.ry ?? 0, at.rz ?? 0);
    this.kids.push(g);
    return this;
  }
  /** Adds an empty named marker (attachment point). */
  anchor(name: string, x: number, y: number, z: number): this {
    return this.part(name, new Kit(), { x, y, z });
  }
  finish(name: string): THREE.Group {
    const root = new THREE.Group();
    root.name = name;
    for (const [key, list] of this.buckets) {
      const mesh = new THREE.Mesh(mergeGeometries(list), MAT[key]);
      mesh.name = `${name}:${key}`;
      mesh.castShadow = key === 'solid';
      mesh.receiveShadow = key !== 'glow';
      root.add(mesh);
    }
    for (const k of this.kids) root.add(k);
    return root;
  }
}
```

<!-- file: src/models/catalog.ts -->
```ts
import type { ColliderBox, ModelId, ModelMeta, ModelOwner } from './types.ts';

type Extra = Partial<Pick<ModelMeta, 'below' | 'originZ' | 'variants' | 'colliders' | 'parts' | 'instanced'>>;
/** Default collider = the full footprint. */
const m = (id: ModelId, owner: ModelOwner, label: string, w: number, d: number, h: number, maxTris: number, e: Extra = {}): ModelMeta => ({
  id, owner, label, w, d, h, maxTris, below: 0, originZ: 0, variants: ['default'], parts: [], instanced: false,
  colliders: [{ x: 0, z: 0, w, d }], ...e,
});
const box = (x: number, z: number, w: number, d: number): ColliderBox => ({ x, z, w, d });
const BODY = ['body', 'head', 'armL', 'armR', 'legL', 'legR', 'hand'] as const;
const npc = (id: ModelId, label: string) =>
  m(id, 'B', label, 1.2, 1, 2.1, 900, { parts: BODY, colliders: [box(0, 0, 0.8, 0.8)] });
const stall = (id: ModelId, label: string) => m(id, 'B', label, 4, 3, 3.4, 1400, { parts: ['counter'] });

export const CATALOG = {
  // ---- Agent A: monuments.ts
  gopuram_virupaksha: m('gopuram_virupaksha', 'A', 'Virupaksha Gopuram', 10, 7, 16, 4500,
    { colliders: [box(-3.25, 0, 3.5, 7), box(3.25, 0, 3.5, 7)] }), // 3-wide walkable passage along z
  stone_chariot: m('stone_chariot', 'A', 'Stone Chariot of Vitthala', 4, 6, 5, 3000, { parts: ['wheelFL', 'wheelFR', 'wheelBL', 'wheelBR'] }),
  lotus_mahal: m('lotus_mahal', 'A', 'Lotus Mahal', 9, 9, 7.5, 4500),
  elephant_stables: m('elephant_stables', 'A', 'Elephant Stables', 24, 5, 7, 5500),
  mahanavami_dibba: m('mahanavami_dibba', 'A', 'Mahanavami Dibba', 12, 12, 5, 2000, { parts: ['throne'] }),
  stepped_tank: m('stepped_tank', 'A', 'Stepped Tank', 10, 10, 0.5, 2500, { below: 2.6 }),
  aqueduct: m('aqueduct', 'A', 'Stone Aqueduct', 10, 1.2, 2.6, 700),
  nine_domed_mosque: m('nine_domed_mosque', 'A', 'Nine-Domed Mosque', 9, 9, 6, 4000),
  moorish_watchtower: m('moorish_watchtower', 'A', 'Moorish Watchtower', 4, 4, 9, 1800),
  // ---- Agent A: landscape.ts
  boulder_ridge: m('boulder_ridge', 'A', 'Granite Ridge', 12, 6, 7, 1600, { variants: ['a', 'b', 'c'] }),
  boulder_cluster: m('boulder_cluster', 'A', 'Boulder Cluster', 4, 4, 3, 500, { variants: ['a', 'b', 'c'], instanced: true }),
  boulder_single: m('boulder_single', 'A', 'Boulder', 1.6, 1.6, 1.2, 80, { instanced: true }),
  tree_palm: m('tree_palm', 'A', 'Coconut Palm', 3.6, 3.6, 6, 350, { instanced: true, colliders: [box(0, 0, 0.6, 0.6)] }),
  tree_banyan: m('tree_banyan', 'A', 'Banyan', 8, 8, 7, 900, { instanced: true, colliders: [box(0, 0, 2, 2)] }),
  tree_banana: m('tree_banana', 'A', 'Banana Plant', 2, 2, 2.6, 160, { instanced: true, colliders: [box(0, 0, 0.5, 0.5)] }),
  coracle: m('coracle', 'A', 'Tungabhadra Coracle', 2.4, 2.4, 1, 400, { parts: ['paddle'] }),
  // ---- Agent B: market.ts
  bazaar_mandapa: m('bazaar_mandapa', 'B', 'Bazaar Mandapa', 8, 4, 4.2, 1200, { variants: ['default', 'weathered'] }),
  stall_spice: stall('stall_spice', 'Pepper & Spice Stall'),
  stall_gem: stall('stall_gem', 'Golconda Gem Stall'),
  stall_horse: m('stall_horse', 'B', 'Warhorse Corral', 8, 6, 3.4, 1400, { parts: ['counter', 'horseA', 'horseB'] }),
  stall_porcelain: stall('stall_porcelain', 'Ming Porcelain & Silk Stall'),
  stall_textile: stall('stall_textile', 'Coromandel Textile & Indigo Stall'),
  stall_betel: stall('stall_betel', 'Pan Supari Stall'),
  // S-bend: enter at the right of the front face, leave at the left of the back face; 3 wide throughout.
  gateway_zigzag: m('gateway_zigzag', 'B', 'Zigzag Gateway', 14, 10, 8, 3500, {
    variants: ['talarigatta', 'bhima'],
    colliders: [box(-2.75, 3.5, 8.5, 3), box(5.75, 3.5, 2.5, 3), box(-6.5, 0, 1, 4), box(6.5, 0, 1, 4), box(-5.75, -3.5, 2.5, 3), box(2.75, -3.5, 8.5, 3)],
  }),
  wall_segment: m('wall_segment', 'B', 'Fort Wall', 8, 1.6, 3.6, 300, { instanced: true }),
  guild_hall: m('guild_hall', 'B', 'Merchant Guild Hall', 9, 7, 6.5, 2800, { parts: ['door'] }),
  warehouse: m('warehouse', 'B', 'Warehouse', 7, 6, 4.5, 1200, { parts: ['door'] }),
  // ---- Agent B: characters.ts
  player_trader: m('player_trader', 'B', 'Trader', 2.4, 6, 2.6, 2600, {
    originZ: -2.4, variants: ['backpack', 'handcart', 'oxcart'], colliders: [box(0, 0, 0.8, 0.8)], parts: [...BODY, 'cargo'] }),
  npc_portuguese: npc('npc_portuguese', 'Portuguese Factor'),
  npc_italian: npc('npc_italian', 'Italian Merchant'),
  npc_persian: npc('npc_persian', 'Persian Broker'),
  npc_guild_elder: npc('npc_guild_elder', 'Kannada Guild Elder'),
  npc_royal_guard: npc('npc_royal_guard', 'Royal Guard'),
  npc_scholar_poet: npc('npc_scholar_poet', 'Scholar-Poet'),
  warhorse: m('warhorse', 'B', 'Arabian Warhorse', 1.1, 3, 2.6, 1100, {
    variants: ['bay', 'grey'], colliders: [box(0, 0, 1, 2.4)], parts: ['body', 'head', 'legFL', 'legFR', 'legBL', 'legBR', 'tail'] }),
} as const satisfies Record<ModelId, ModelMeta>;
```

<!-- file: src/models/placeholder.ts -->
```ts
import type { ModelBuilder, ModelMeta } from './types.ts';
import { Kit } from './kit.ts';

/** Grey-box stand-in that satisfies the contract, so the game runs before any real model exists. */
export const placeholder = (meta: ModelMeta): ModelBuilder => () => {
  const k = new Kit();
  if (meta.colliders.length > 1) for (const c of meta.colliders) k.box(c.w, meta.h, c.d, 'dressedStone', { x: c.x, z: c.z });
  else k.box(meta.w, meta.h + meta.below, meta.d, meta.owner === 'A' ? 'granite' : 'plaster', { y: -meta.below, z: meta.originZ });
  for (const p of meta.parts) k.anchor(p, 0, 0, 0);
  return k.finish(meta.id);
};
```

<!-- file: src/models/index.ts -->
```ts
import type { BuildOptions, BuilderMap, ModelId } from './types.ts';
import { MONUMENTS } from './monuments.ts';
import { LANDSCAPE } from './landscape.ts';
import { MARKET } from './market.ts';
import { CHARACTERS } from './characters.ts';

export const BUILDERS: BuilderMap<ModelId> = { ...MONUMENTS, ...LANDSCAPE, ...MARKET, ...CHARACTERS };
export const buildModel = (id: ModelId, opts?: BuildOptions) => BUILDERS[id](opts);
export { CATALOG } from './catalog.ts';
export { MAT } from './kit.ts';
```

<!-- file: test/contract.ts -->
```ts
import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { CATALOG } from '../src/models/catalog.ts';
import { MAT } from '../src/models/kit.ts';
import type { ModelBuilder, ModelMeta } from '../src/models/types.ts';

const EPS = 0.05;
const meshes = (o: THREE.Object3D) => { const l: THREE.Mesh[] = []; o.traverse((c) => { if (c instanceof THREE.Mesh) l.push(c); }); return l; };
const bytes = (o: THREE.Object3D) => meshes(o).map((x) => Array.from(x.geometry.getAttribute('position').array).join()).join('|');

export function checkModels(map: Readonly<Record<string, ModelBuilder>>) {
  for (const [id, build] of Object.entries(map)) test(`model ${id}`, () => {
    const meta = (CATALOG as Record<string, ModelMeta>)[id]!;
    const fill = [0, 0, 0];
    for (const variant of meta.variants) {
      const g = build({ seed: 7, variant });
      const at = `${id}/${variant}`;
      assert.equal(g.name, id, 'root name must equal the model id');
      assert.ok(g.position.lengthSq() === 0 && g.rotation.x === 0 && g.rotation.y === 0 && g.rotation.z === 0 && g.scale.x === 1, `${at} root transform must be identity`);
      g.updateMatrixWorld(true);
      const b = new THREE.Box3().setFromObject(g, true);
      assert.ok(b.min.x >= -meta.w / 2 - EPS && b.max.x <= meta.w / 2 + EPS, `${at} x ${b.min.x}..${b.max.x} exceeds w ${meta.w}`);
      assert.ok(b.min.z >= meta.originZ - meta.d / 2 - EPS && b.max.z <= meta.originZ + meta.d / 2 + EPS, `${at} z ${b.min.z}..${b.max.z} exceeds d ${meta.d}`);
      assert.ok(b.max.y <= meta.h + EPS, `${at} top ${b.max.y} exceeds h ${meta.h}`);
      assert.ok(Math.abs(b.min.y + meta.below) <= EPS, `${at} bottom ${b.min.y}, expected ${-meta.below}`);
      [(b.max.x - b.min.x) / meta.w, (b.max.y - b.min.y) / (meta.h + meta.below), (b.max.z - b.min.z) / meta.d].forEach((v, i) => { fill[i] = Math.max(fill[i]!, v); });
      const ms = meshes(g);
      const tris = ms.reduce((a, x) => a + x.geometry.getAttribute('position').count / 3, 0);
      assert.ok(tris <= meta.maxTris, `${at} ${tris} tris > ${meta.maxTris}`);
      const allowed = new Set<unknown>(Object.values(MAT));
      for (const x of ms) {
        assert.ok(allowed.has(x.material), `${at} ${x.name} must use a kit MAT material`);
        assert.ok(x.geometry.getAttribute('color') && x.geometry.getAttribute('normal'), `${at} ${x.name} needs color and normal`);
        assert.ok(Array.from(x.geometry.getAttribute('position').array).every(Number.isFinite), `${at} ${x.name} has NaN`);
      }
      if (meta.instanced) assert.ok(g.children.length === 1 && ms.length === 1, `${at} must be exactly one mesh`);
      assert.ok(g.children.filter((c) => c instanceof THREE.Mesh).length <= 3, `${at} has more than 3 root meshes`);
      for (const p of meta.parts) assert.ok(g.getObjectByName(p), `${at} missing part "${p}"`);
      assert.equal(bytes(g), bytes(build({ seed: 7, variant })), `${at} is not deterministic`);
    }
    fill.forEach((v, i) => assert.ok(v >= 0.6, `${id} fills only ${(v * 100).toFixed(0)}% of ${'xyz'[i]}`));
  });
}
```

<!-- file: test/models-a.test.ts -->
```ts
import { LANDSCAPE } from '../src/models/landscape.ts';
import { MONUMENTS } from '../src/models/monuments.ts';
import { checkModels } from './contract.ts';
checkModels({ ...MONUMENTS, ...LANDSCAPE });
```

<!-- file: test/models-b.test.ts -->
```ts
import { CHARACTERS } from '../src/models/characters.ts';
import { MARKET } from '../src/models/market.ts';
import { checkModels } from './contract.ts';
checkModels({ ...MARKET, ...CHARACTERS });
```

Grey-box starting points. **Agent A replaces the first two, Agent B the last two.**

<!-- file: src/models/monuments.ts -->
```ts
import type { BuilderMap, MonumentId } from './types.ts';
import { CATALOG } from './catalog.ts';
import { placeholder } from './placeholder.ts';

export const MONUMENTS: BuilderMap<MonumentId> = {
  gopuram_virupaksha: placeholder(CATALOG.gopuram_virupaksha),
  stone_chariot: placeholder(CATALOG.stone_chariot),
  lotus_mahal: placeholder(CATALOG.lotus_mahal),
  elephant_stables: placeholder(CATALOG.elephant_stables),
  mahanavami_dibba: placeholder(CATALOG.mahanavami_dibba),
  stepped_tank: placeholder(CATALOG.stepped_tank),
  aqueduct: placeholder(CATALOG.aqueduct),
  nine_domed_mosque: placeholder(CATALOG.nine_domed_mosque),
  moorish_watchtower: placeholder(CATALOG.moorish_watchtower),
};
```

<!-- file: src/models/landscape.ts -->
```ts
import type { BuilderMap, LandscapeId } from './types.ts';
import { CATALOG } from './catalog.ts';
import { placeholder } from './placeholder.ts';

export const LANDSCAPE: BuilderMap<LandscapeId> = {
  boulder_ridge: placeholder(CATALOG.boulder_ridge),
  boulder_cluster: placeholder(CATALOG.boulder_cluster),
  boulder_single: placeholder(CATALOG.boulder_single),
  tree_palm: placeholder(CATALOG.tree_palm),
  tree_banyan: placeholder(CATALOG.tree_banyan),
  tree_banana: placeholder(CATALOG.tree_banana),
  coracle: placeholder(CATALOG.coracle),
};
```

<!-- file: src/models/market.ts -->
```ts
import type { BuilderMap, MarketId } from './types.ts';
import { CATALOG } from './catalog.ts';
import { placeholder } from './placeholder.ts';

export const MARKET: BuilderMap<MarketId> = {
  bazaar_mandapa: placeholder(CATALOG.bazaar_mandapa),
  stall_spice: placeholder(CATALOG.stall_spice),
  stall_gem: placeholder(CATALOG.stall_gem),
  stall_horse: placeholder(CATALOG.stall_horse),
  stall_porcelain: placeholder(CATALOG.stall_porcelain),
  stall_textile: placeholder(CATALOG.stall_textile),
  stall_betel: placeholder(CATALOG.stall_betel),
  gateway_zigzag: placeholder(CATALOG.gateway_zigzag),
  wall_segment: placeholder(CATALOG.wall_segment),
  guild_hall: placeholder(CATALOG.guild_hall),
  warehouse: placeholder(CATALOG.warehouse),
};
```

<!-- file: src/models/characters.ts -->
```ts
import type { BuilderMap, CharacterId } from './types.ts';
import { CATALOG } from './catalog.ts';
import { placeholder } from './placeholder.ts';

export const CHARACTERS: BuilderMap<CharacterId> = {
  player_trader: placeholder(CATALOG.player_trader),
  npc_portuguese: placeholder(CATALOG.npc_portuguese),
  npc_italian: placeholder(CATALOG.npc_italian),
  npc_persian: placeholder(CATALOG.npc_persian),
  npc_guild_elder: placeholder(CATALOG.npc_guild_elder),
  npc_royal_guard: placeholder(CATALOG.npc_royal_guard),
  npc_scholar_poet: placeholder(CATALOG.npc_scholar_poet),
  warhorse: placeholder(CATALOG.warhorse),
};
```

## 6. Building the prototype

### 6.1 Scaffold in one command

Run this from the project root. It writes every `<!-- file: … -->` block in this document to disk and never overwrites an existing file.

```bash
node --input-type=module -e '
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { dirname } from "node:path";
const doc = readFileSync("docs/architecture.md", "utf8");
for (const [, path, body] of doc.matchAll(/<!-- file: (\S+) -->\n```\w*\n([\s\S]*?)\n```/g)) {
  if (existsSync(path)) { console.log("skip ", path); continue; }
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, body + "\n");
  console.log("write", path);
}'
npm install && npm run check && npm run dev
```

Then open `/?view=map` to see the grey-box city. Run `git init` and commit before starting the two model agents, so their changes can be reviewed and reverted separately. The folder is not a git repository today.

### 6.2 File tree

```
HampiTrader/
├─ package.json  tsconfig.json  vite.config.ts  index.html  .gitignore
├─ docs/                 architecture.md, historical_research.md, museum_exhibit_notes.md
├─ src/
│  ├─ main.ts            wiring only
│  ├─ sim/               pure rules                         [Appendix A]
│  │  ├─ data.ts         goods, districts, constants, events
│  │  └─ engine.ts       state, read model, dispatch
│  ├─ world/
│  │  ├─ layout.ts       placements, roads, barriers, portals [Appendix B]
│  │  ├─ terrain.ts      ground, river, roads, tank cut-out
│  │  ├─ scatter.ts      instanced trees, boulders and walls
│  │  ├─ world.ts        builds the scene from PLACES, day and era light
│  │  └─ actors.ts       player and NPC animation, carts
│  ├─ models/            the contract and the two agents' files [§5]
│  ├─ engine/
│  │  ├─ renderer.ts     WebGL, resize, quality level
│  │  ├─ camera.ts       follow, table view, establishing shots
│  │  ├─ input.ts        keyboard, touch, gamepad → intents
│  │  ├─ player.ts       movement, collision, portal crossing
│  │  └─ platform.ts     saves and sharing
│  ├─ ui/
│  │  ├─ ui.ts           mounts panels, render(state), onEvent
│  │  ├─ panels/         hud, trade, map, gate, hundi, ledger, dialogue, ending
│  │  ├─ text.ts         every player-facing string
│  │  └─ style.css
│  └─ audio/audio.ts     small Web Audio cues, after first input
├─ test/                 sim, layout, models
└─ tools/balance.ts      the bots behind §4.6
```

**Import rule.** `sim` imports nothing outside itself. `models` imports only Three.js. `world` and `engine` import `sim` and `models`. `ui` imports `sim` and never Three.js.

### 6.3 Key mechanics for the lead

- **Portals.** When the player crosses a `PORTALS` line by 0.6 units, dispatch `travel`. If it is refused, push the player back 1.5 units and show the reason. At a gate, open the gate dialogue 2 units before the line. The barriers seal the districts (tested), so no toll can be walked around.
- **Collision.** The player is a circle of radius 0.4 against rotated collider boxes and barriers. Resolve X and Z separately so the player slides along walls.
- **Terrain.** Flat at y = 0 wherever the player can walk, 1-unit grid cells, vertex colours from `PAL`. Skip cells under any model whose `below` is above 0. The river surface sits at −0.3 from x = 41.
- **Barriers.** Dress `wall` lines with instanced `wall_segment`, and `rock` lines with instanced `boulder_cluster` at varied seed, scale and turn.
- **Saving.** Save the state JSON after each `endDay` and after each panel closes, under `hampi.save.v1`. If `version` does not match, start fresh.
- **Quality.** If the average frame exceeds 22 ms for 2 seconds, step down in order: pixel ratio 2 → 1.5 → 1, shadow map 2048 → 1024, shadows off.

### 6.4 Budgets

| | Limit |
|---|---|
| JavaScript, gzipped | 300 KB (grey-box today: 147 KB) |
| First playable frame | 3 s on a mid-range phone on 4G |
| Frame rate | 60 fps on a laptop, 30 fps on a mid-range phone |
| Draw calls | 150 before shadows |
| Triangles in the scene | 250,000. Placed models and barriers total 107,000 even if every model hits its ceiling |

### 6.5 Milestones

Work on M1 and the two model agents runs in parallel from the moment M0 passes.

| | Deliver | Accept when |
|---|---|---|
| **M0 Scaffold** | §6.1, committed | `npm run check` passes and `?view=map` shows the city |
| **M1 Walk** | Terrain, light, camera, movement, portals, `?view=gallery` | Walk the full ring; every toll gate stops you |
| **M2 Trade** | HUD, trade, gate, hundi, map, ledger, contracts | A full 28-day run is playable with grey-box art |
| **M3 Story** | Scripted Day 1, dialogue, insights, rumours, four endings with history notes | All four endings reached by hand, using `?seed=` and a debug day-skip |
| **M4 Models in** | Agents' work merged | Both model test files pass with no placeholders left |
| **M5 Feel** | Title dive, sound, era palettes, share card, 480×480 pass | Five people who have never seen it play a run unaided |

**Run length.** The target is 10–15 minutes. At 7 units/s, neighbouring districts are roughly 3–6 seconds apart, so a fast-travelling run should land in range, and a fully walked run probably takes over 20 minutes. This is an estimate. Measure it at M2; if runs are long, cut days before speeding up the trader.

### 6.6 Not in the prototype

No accounts, backend, multiplayer, combat, procedural city, hired caravans, localisation beyond English, or Steam code. Keep every string in `ui/text.ts` so Kannada, Hindi and Telugu can follow.

### 6.7 Project files

<!-- file: package.json -->
```json
{
  "name": "hampi-trader",
  "private": true,
  "version": "0.1.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "typecheck": "tsc --noEmit",
    "test": "node --test \"test/**/*.test.ts\"",
    "balance": "node tools/balance.ts",
    "build": "tsc --noEmit && vite build",
    "preview": "vite preview",
    "check": "npm run typecheck && npm test && npm run build"
  },
  "dependencies": { "three": "0.187.0" },
  "devDependencies": {
    "@types/node": "^26.0.0",
    "@types/three": "0.187.0",
    "typescript": "~7.0.2",
    "vite": "^8.4.4"
  }
}
```

<!-- file: tsconfig.json -->
```json
{
  "compilerOptions": {
    "target": "ES2022", "module": "ESNext", "moduleResolution": "bundler",
    "lib": ["ES2023", "DOM", "DOM.Iterable"], "types": ["node", "vite/client"],
    "strict": true, "noUncheckedIndexedAccess": true, "verbatimModuleSyntax": true,
    "erasableSyntaxOnly": true, "allowImportingTsExtensions": true,
    "noEmit": true, "skipLibCheck": true
  },
  "include": ["src", "test", "tools", "vite.config.ts"]
}
```

<!-- file: vite.config.ts -->
```ts
import { defineConfig } from 'vite';

export default defineConfig({
  base: './', // relative URLs: works on a domain root, an itch.io subfolder and Electron file://
  build: { target: 'es2022', assetsInlineLimit: 4096 },
});
```

<!-- file: .gitignore -->
```text
node_modules
dist
.DS_Store
.omc
Photos-1-001*
```

<!-- file: index.html -->
```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
    <title>Hampi Trader</title>
    <meta name="description" content="Start with a borrowed purse in 1505. Trade your way through Vijayanagara." />
    <meta name="theme-color" content="#2a1d18" />
    <style>
      html, body { margin: 0; height: 100%; overflow: hidden; background: #2a1d18; touch-action: none; }
      #view { display: block; width: 100%; height: 100%; }
      #ui { position: fixed; inset: 0; pointer-events: none; }
    </style>
  </head>
  <body>
    <canvas id="view"></canvas>
    <div id="ui"></div>
    <script type="module" src="/src/main.ts"></script>
  </body>
</html>
```

<!-- file: src/main.ts -->
```ts
// Scaffold bootstrap: renders the whole city from the registry. Replace with the real app wiring in milestone M1.
import * as THREE from 'three';
import { buildModel } from './models/index.ts';
import { PAL } from './models/palette.ts';
import { BARRIERS, BARRIER_T, DISTRICTS, PLACES, RIVER_X, ROADS, WORLD } from './world/layout.ts';

const canvas = document.querySelector<HTMLCanvasElement>('#view')!;
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
const scene = new THREE.Scene();
scene.background = new THREE.Color(PAL.sand);
scene.add(new THREE.HemisphereLight(0xfff1d6, 0x9a6a43, 1.6));
const sun = new THREE.DirectionalLight(0xffe2b0, 2.6);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -80, right: 80, top: 80, bottom: -80, near: 1, far: 260 });
sun.position.set(-60, 90, 40);
scene.add(sun);

const slab = (x0: number, x1: number, z0: number, z1: number, y: number, h: number, color: number) => {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, h, z1 - z0), new THREE.MeshStandardMaterial({ color }));
  mesh.position.set((x0 + x1) / 2, y + h / 2, (z0 + z1) / 2);
  mesh.receiveShadow = true;
  scene.add(mesh);
};
slab(WORLD.minX, RIVER_X, WORLD.minZ, WORLD.maxZ, -1, 1, PAL.verdigris);
slab(RIVER_X, WORLD.maxX, WORLD.minZ, WORLD.maxZ, -1, 0.7, PAL.river);
for (const line of ROADS) line.slice(1).forEach(([x1, z1], i) => {
  const [x0, z0] = line[i]!;
  slab(Math.min(x0, x1) - 2.5, Math.max(x0, x1) + 2.5, Math.min(z0, z1) - 2.5, Math.max(z0, z1) + 2.5, 0, 0.03, PAL.road);
});
for (const { kind, line: [x0, z0, x1, z1] } of BARRIERS) {
  const t = BARRIER_T / 2;
  slab(x0 === x1 ? x0 - t : x0, x0 === x1 ? x1 + t : x1, z0 === z1 ? z0 - t : z0, z0 === z1 ? z1 + t : z1, 0, 3, kind === 'wall' ? PAL.dressedStone : PAL.graniteRust);
}
for (const p of PLACES) {
  const g = buildModel(p.m, { seed: p.seed ?? 1, ...(p.variant ? { variant: p.variant } : {}) });
  g.position.set(p.x, 0, p.z);
  g.rotation.y = p.ry ?? 0;
  scene.add(g);
}

// ?view=map shows the whole diorama; default is the play camera at the first spawn.
const isMap = new URLSearchParams(location.search).get('view') === 'map';
const pitch = THREE.MathUtils.degToRad(40);
const camera = new THREE.PerspectiveCamera(18, 1, 1, 800);
const [sx, sz] = isMap ? [0, 2] : DISTRICTS[0]!.spawn;
function frame() {
  const { clientWidth: w, clientHeight: h } = canvas;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  const dist = isMap ? 380 / Math.min(1, camera.aspect) : 76;
  camera.position.set(sx, Math.sin(pitch) * dist, sz + Math.cos(pitch) * dist);
  camera.lookAt(sx, 0, sz);
  camera.updateProjectionMatrix();
  renderer.render(scene, camera);
}
addEventListener('resize', frame);
frame();
```

## Appendix A. Simulation kernel (tested)

<!-- file: src/sim/data.ts -->
```ts
export type GoodId = 'betel' | 'pepper' | 'textile' | 'porcelain' | 'gem' | 'horse';
export type DistrictId =
  | 'hampi_bazaar' | 'krishna_bazaar' | 'pan_supari'
  | 'moorish_quarter' | 'vitthala_bazaar' | 'soolai_bazaar';

export const GOODS: readonly GoodId[] = ['betel', 'pepper', 'textile', 'porcelain', 'gem', 'horse'];

/** The city is a ring around Matanga Hill. Neighbours are index ±1 (mod 6). */
export const RING: readonly DistrictId[] = [
  'hampi_bazaar', 'krishna_bazaar', 'pan_supari', 'moorish_quarter', 'vitthala_bazaar', 'soolai_bazaar',
];
/** Ring edges [i, i+1] that pass through a Sunka gate: Domed, Bhima's, Talarigatta. */
export const GATED_EDGES: readonly number[] = [2, 3, 4];

export interface GoodDef {
  base: number;       // panam at the imperial average
  weight: number;     // load units; gems and horses use their own cart limits
  impact: number;     // log-price move per unit traded (market depth)
  sigma: number;      // daily log-volatility
  spoil: number;      // chance each unit is lost overnight
  minMaryada: number; // guild licence
}
export const GOOD: Record<GoodId, GoodDef> = {
  betel:     { base: 5,   weight: 1, impact: 0.012, sigma: 0.06, spoil: 0.25, minMaryada: 0 },
  pepper:    { base: 12,  weight: 1, impact: 0.005, sigma: 0.05, spoil: 0,    minMaryada: 0 },
  textile:   { base: 30,  weight: 2, impact: 0.008, sigma: 0.05, spoil: 0,    minMaryada: 0 },
  porcelain: { base: 75,  weight: 3, impact: 0.012, sigma: 0.06, spoil: 0.02, minMaryada: 0 },
  gem:       { base: 420, weight: 0, impact: 0.05,  sigma: 0.09, spoil: 0,    minMaryada: 20 },
  horse:     { base: 800, weight: 0, impact: 0.06,  sigma: 0.07, spoil: 0.03, minMaryada: 30 },
};

/** Structural price multiplier per district, columns in RING order. */
export const MULT: Record<GoodId, readonly number[]> = {
  //          hampi krish  pan   moor  vitt  soolai
  betel:     [1.0,  0.72, 1.35, 1.1,  1.15, 1.05],
  pepper:    [0.8,  0.92, 1.05, 1.22, 1.28, 0.95],
  textile:   [0.95, 0.8,  1.08, 1.25, 1.2,  1.0],
  porcelain: [1.1,  1.12, 1.32, 0.78, 0.92, 1.15],
  gem:       [1.0,  1.02, 1.16, 1.1,  1.22, 0.86],
  horse:     [1.12, 1.1,  1.3,  0.94, 0.82, 1.05],
};

export interface CartDef { id: 'backpack' | 'handcart' | 'oxcart'; cap: number; horses: number; gems: number; price: number; upkeep: number; workBonus: number }
export const CARTS: readonly CartDef[] = [
  { id: 'backpack', cap: 20,  horses: 0, gems: 1, price: 0,   upkeep: 0, workBonus: 0 },
  { id: 'handcart', cap: 60,  horses: 1, gems: 3, price: 160, upkeep: 2, workBonus: 8 },
  { id: 'oxcart',   cap: 160, horses: 4, gems: 8, price: 600, upkeep: 6, workBonus: 18 },
];

export const C = {
  days: 28, eraII: 8, eraIII: 21, watches: 4,
  startCash: 320, startLoan: 240, startLoanDue: 7, startMaryada: 10,
  spread: 0.02, kappa: 0.22,
  living: 5, horseFeed: 10, tollFlat: 2, tollRate: 0.02,
  loanRate: 0.03, loanTerm: 5, repayMinDays: 3,
  eventChance: 0.45, rumourTruth: 0.75,
  porterWage: 18, nightPay: 140, recoverAt: 40,
  courtDay: 20, seatWorth: 4000, seatMaryada: 50,
  voyageFrom: 21, voyageTo: 25, voyageWorth: 1500, voyageMaryada: 30,
} as const;

export interface EventDef { id: string; good: GoodId; at: readonly DistrictId[] | 'all'; shock: number; eras: readonly number[] }
export const EVENTS: readonly EventDef[] = [
  { id: 'monsoon_flood',         good: 'betel',     at: 'all',                                 shock: 0.45,  eras: [1, 2, 3] },
  { id: 'malabar_convoy',        good: 'pepper',    at: ['hampi_bazaar', 'soolai_bazaar'],     shock: -0.35, eras: [1, 2] },
  { id: 'portuguese_galleon',    good: 'horse',     at: ['vitthala_bazaar', 'moorish_quarter'], shock: -0.35, eras: [1, 2] },
  { id: 'portuguese_pepper_bid', good: 'pepper',    at: ['vitthala_bazaar'],                   shock: 0.4,   eras: [2, 3] },
  { id: 'deccan_skirmish',       good: 'horse',     at: ['pan_supari'],                        shock: 0.4,   eras: [1, 2, 3] },
  { id: 'royal_preemption',      good: 'horse',     at: 'all',                                 shock: -0.3,  eras: [2, 3] },
  { id: 'ming_cargo_glut',       good: 'porcelain', at: ['moorish_quarter'],                   shock: -0.35, eras: [2] },
  { id: 'golconda_find',         good: 'gem',       at: ['soolai_bazaar'],                     shock: -0.35, eras: [2] },
  { id: 'coromandel_cyclone',    good: 'textile',   at: 'all',                                 shock: 0.35,  eras: [2, 3] },
  { id: 'flight_to_gems',        good: 'gem',       at: 'all',                                 shock: 0.3,   eras: [3] },
];
```

<!-- file: src/sim/engine.ts -->
```ts
import { C, CARTS, EVENTS, GATED_EDGES, GOOD, GOODS, MULT, RING } from './data.ts';
import type { DistrictId, GoodId } from './data.ts';

export type Ending = 'banished' | 'chandragiri' | 'vesuvius' | 'council';
export type InsightId =
  | 'spatial_arbitrage' | 'liquidity_vs_solvency' | 'leverage_spiral' | 'comparative_advantage'
  | 'monopoly_preemption' | 'carrying_cost' | 'asymmetric_information' | 'social_capital';
export interface Loan { day: number; principal: number; owed: number; dueDay: number }
export interface Contract { good: GoodId; qty: number; to: DistrictId; byDay: number; reward: number }

/** Plain JSON. No classes, no functions, no Dates: save === JSON.stringify(state). */
export interface SimState {
  version: 1; rng: number; day: number; watches: number; at: DistrictId;
  cash: number; maryada: number; heat: number; cart: number; gifts: number; defaults: number;
  destitute: boolean; traded: boolean;
  inv: Record<GoodId, number>; avgCost: Record<GoodId, number>; profit: Record<GoodId, number>;
  /** log-price deviation from structural price, [good][RING index] */
  x: Record<GoodId, number[]>;
  loan: Loan | null; contract: Contract | null; board: Contract | null;
  rumour: { event: string; willHappen: boolean } | null; // UI must never reveal willHappen
  insights: InsightId[]; ending: Ending | null;
}
export type Command =
  | { t: 'buy' | 'sell'; good: GoodId; qty: number }
  | { t: 'travel'; to: DistrictId; night?: boolean }
  | { t: 'borrow'; amount: number }
  | { t: 'repay' | 'upgradeCart' | 'endow' | 'acceptContract' | 'deliverContract' | 'endDay' }
  | { t: 'porter' | 'nightRun' | 'acceptSeat' | 'acceptVoyage' };
export type SimEvent =
  | { t: 'refused'; reason: string }
  | { t: 'traded'; side: 'buy' | 'sell'; good: GoodId; qty: number; total: number; profit: number }
  | { t: 'moved'; to: DistrictId; toll: number } | { t: 'caught'; fine: number }
  | { t: 'dayEnded'; costs: number; spoiled: Partial<Record<GoodId, number>> }
  | { t: 'defaulted' } | { t: 'destitute' }
  | { t: 'news'; event: string; happened: boolean } | { t: 'rumour'; event: string }
  | { t: 'insight'; id: InsightId } | { t: 'ending'; id: Ending } | { t: 'ok'; what: string };

// ---------- deterministic randomness (mulberry32; the state lives in the save) ----------
export function roll(s: SimState): number {
  s.rng = (s.rng + 0x6d2b79f5) >>> 0;
  let t = s.rng;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}
const gauss = (s: SimState) => Math.sqrt(-2 * Math.log(1 - roll(s))) * Math.cos(2 * Math.PI * roll(s));
const perGood = <T>(f: (g: GoodId) => T) => Object.fromEntries(GOODS.map((g) => [g, f(g)])) as Record<GoodId, T>;
const ix = (d: DistrictId) => RING.indexOf(d);
const clampM = (v: number) => Math.max(0, Math.min(100, v));

export function createGame(seed: number): SimState {
  const s: SimState = {
    version: 1, rng: seed >>> 0, day: 1, watches: C.watches, at: 'hampi_bazaar',
    cash: C.startCash, maryada: C.startMaryada, heat: 0, cart: 0, gifts: 0, defaults: 0,
    destitute: false, traded: false,
    inv: perGood(() => 0), avgCost: perGood(() => 0), profit: perGood(() => 0), x: perGood(() => RING.map(() => 0)),
    loan: { day: 1, principal: C.startLoan, owed: C.startLoan, dueDay: C.startLoanDue },
    contract: null, board: null, rumour: null, insights: [], ending: null,
  };
  for (const g of GOODS) s.x[g] = s.x[g].map(() => gauss(s) * GOOD[g].sigma);
  s.board = makeContract(s);
  return s;
}

// ---------- read model (pure; UI calls these) ----------
export const era = (day: number) => (day < C.eraII ? 1 : day < C.eraIII ? 2 : 3);
function demand(s: SimState, g: GoodId, i: number): number {
  let m = 1;
  if (era(s.day) === 3) m *= g === 'gem' || g === 'horse' ? 1.1 : 0.92;
  if (s.day >= 18 && s.day <= 20 && i === 2) m *= 1.2; // Mahanavami at the Royal Centre
  return m;
}
export function midPrice(s: SimState, g: GoodId, d: DistrictId = s.at): number {
  const i = ix(d);
  return GOOD[g].base * MULT[g][i]! * demand(s, g, i) * Math.exp(s.x[g][i]!);
}
export const buyPrice = (s: SimState, g: GoodId, d: DistrictId = s.at) =>
  Math.max(1, Math.ceil(midPrice(s, g, d) * (1 + C.spread)));
/** Sells price AFTER their own impact. Without this, buy-then-sell on the spot is free money. */
export const sellPrice = (s: SimState, g: GoodId, d: DistrictId = s.at) =>
  Math.max(1, Math.floor(midPrice(s, g, d) * Math.exp(-GOOD[g].impact) * (1 - C.spread)));
export const load = (s: SimState) => GOODS.reduce((a, g) => a + s.inv[g] * GOOD[g].weight, 0);
export const cargoValue = (s: SimState) => GOODS.reduce((a, g) => a + s.inv[g] * GOOD[g].base, 0);
export const netWorth = (s: SimState) =>
  Math.round(s.cash + cargoValue(s) * 0.9 + CARTS[s.cart]!.price * 0.5 - (s.loan?.owed ?? 0));
export const ringDistance = (a: DistrictId, b: DistrictId) => {
  const k = Math.abs(ix(a) - ix(b));
  return Math.min(k, RING.length - k);
};
export function isGated(a: DistrictId, b: DistrictId): boolean {
  const lo = Math.min(ix(a), ix(b));
  return Math.abs(ix(a) - ix(b)) === 1 && GATED_EDGES.includes(lo);
}
export const tollDue = (s: SimState) => Math.ceil(C.tollFlat + cargoValue(s) * C.tollRate * (1 - s.maryada / 250));
export const creditLimit = (s: SimState) =>
  s.loan || s.defaults >= 2 ? 0 : Math.floor(Math.max(80, netWorth(s)) * (0.5 + s.maryada / 100));
export const endowCost = (s: SimState) => 50 * 2 ** s.gifts;
export const dailyCost = (s: SimState) => C.living + CARTS[s.cart]!.upkeep + s.inv.horse * C.horseFeed;
export function buyBlock(s: SimState, g: GoodId): string | null {
  const c = CARTS[s.cart]!;
  if (s.maryada < GOOD[g].minMaryada) return 'licence';
  if (s.cash < buyPrice(s, g)) return 'cash';
  if (g === 'horse' ? s.inv.horse >= c.horses : g === 'gem' ? s.inv.gem >= c.gems : load(s) + GOOD[g].weight > c.cap) return 'capacity';
  return null;
}
const clean = (s: SimState) => !s.loan && s.heat === 0;
export const seatOpen = (s: SimState) =>
  s.day === C.courtDay && s.at === 'pan_supari' && clean(s) && s.maryada >= C.seatMaryada && netWorth(s) >= C.seatWorth;
export const voyageOpen = (s: SimState) =>
  s.day >= C.voyageFrom && s.day <= C.voyageTo && s.at === 'vitthala_bazaar' && !s.loan &&
  s.maryada >= C.voyageMaryada && netWorth(s) >= C.voyageWorth;

// ---------- the only write path ----------
export function dispatch(s: SimState, c: Command): SimEvent[] {
  const out: SimEvent[] = [];
  const no = (reason: string) => (out.push({ t: 'refused', reason }), out);
  if (s.ending) return no('ended');
  if (s.destitute && !['porter', 'nightRun', 'endDay'].includes(c.t)) return no('destitute');
  const i = ix(s.at);
  switch (c.t) {
    case 'buy': {
      let n = 0, total = 0;
      for (; n < c.qty && !buyBlock(s, c.good); n++) {
        const p = buyPrice(s, c.good);
        s.cash -= p; total += p;
        s.avgCost[c.good] = (s.avgCost[c.good] * s.inv[c.good] + p) / (s.inv[c.good] + 1);
        s.inv[c.good]++; s.x[c.good][i]! += GOOD[c.good].impact;
      }
      if (!n) return no(buyBlock(s, c.good) ?? 'qty');
      out.push({ t: 'traded', side: 'buy', good: c.good, qty: n, total, profit: 0 });
      break;
    }
    case 'sell': {
      let n = 0, total = 0;
      for (; n < c.qty && s.inv[c.good] > 0; n++) {
        const p = sellPrice(s, c.good);
        s.cash += p; total += p; s.inv[c.good]--; s.x[c.good][i]! -= GOOD[c.good].impact;
      }
      if (!n) return no('stock');
      const profit = Math.round(total - n * s.avgCost[c.good]);
      book(s, c.good, profit, out);
      out.push({ t: 'traded', side: 'sell', good: c.good, qty: n, total, profit });
      break;
    }
    case 'travel': {
      if (ringDistance(s.at, c.to) !== 1) return no('not_adjacent');
      if (s.watches < 1) return no('no_watches');
      let toll = 0;
      if (isGated(s.at, c.to)) {
        if (c.night) {
          if (roll(s) < Math.min(0.8, 0.3 + 0.12 * s.heat)) { caught(s, out); if (s.ending) return out; } else s.heat++;
        } else {
          toll = tollDue(s);
          if (s.cash < toll) { if (netWorth(s) > 0) learn(s, 'liquidity_vs_solvency', out); return no('toll'); }
          s.cash -= toll;
        }
      }
      s.watches--; s.at = c.to;
      out.push({ t: 'moved', to: c.to, toll });
      break;
    }
    case 'borrow': {
      const n = Math.min(Math.floor(c.amount), creditLimit(s));
      if (n < 20) return no('credit');
      s.cash += n; s.loan = { day: s.day, principal: n, owed: n, dueDay: s.day + C.loanTerm };
      out.push({ t: 'ok', what: 'borrowed' });
      break;
    }
    case 'repay':
      if (!s.loan || s.cash < s.loan.owed) return no('cash');
      settleLoan(s, out);
      break;
    case 'upgradeCart': {
      const next = CARTS[s.cart + 1];
      if (!next) return no('max');
      if (s.cash < next.price) return no('cash');
      s.cash -= next.price; s.cart++; out.push({ t: 'ok', what: next.id });
      break;
    }
    case 'endow': {
      const cost = endowCost(s);
      if (s.cash < cost) return no('cash');
      s.cash -= cost; s.gifts++; gain(s, 6, out); out.push({ t: 'ok', what: 'endowed' });
      break;
    }
    case 'acceptContract':
      if (!s.board || s.contract) return no('contract');
      s.contract = s.board; s.board = null; out.push({ t: 'ok', what: 'contract' });
      break;
    case 'deliverContract': {
      const k = s.contract;
      if (!k || k.to !== s.at || s.inv[k.good] < k.qty) return no('contract');
      s.inv[k.good] -= k.qty; s.cash += k.reward; s.contract = null;
      book(s, k.good, Math.round(k.reward - k.qty * s.avgCost[k.good]), out);
      gain(s, 5, out); out.push({ t: 'ok', what: 'delivered' });
      break;
    }
    case 'porter':
      if (!s.destitute || s.watches < 1) return no('porter');
      s.cash += C.porterWage; s.watches = 0; out.push({ t: 'ok', what: 'porter' });
      break;
    case 'nightRun':
      if (!s.destitute || s.watches < 1) return no('nightRun');
      s.watches = 0;
      if (roll(s) < Math.min(0.8, 0.45 + 0.12 * s.heat)) finish(s, 'banished', out);
      else { s.heat += 2; s.cash += C.nightPay; s.destitute = false; out.push({ t: 'ok', what: 'nightRun' }); }
      break;
    case 'acceptSeat': if (!seatOpen(s)) return no('seat'); finish(s, 'council', out); break;
    case 'acceptVoyage': if (!voyageOpen(s)) return no('voyage'); finish(s, 'vesuvius', out); break;
    case 'endDay': endDay(s, out); break;
  }
  return out;
}

function finish(s: SimState, id: Ending, out: SimEvent[]) { s.ending = id; out.push({ t: 'ending', id }); }
function learn(s: SimState, id: InsightId, out: SimEvent[]) {
  if (!s.insights.includes(id)) { s.insights.push(id); out.push({ t: 'insight', id }); }
}
function gain(s: SimState, n: number, out: SimEvent[]) {
  const before = s.maryada;
  s.maryada = clampM(s.maryada + n);
  if (before < GOOD.gem.minMaryada && s.maryada >= GOOD.gem.minMaryada) learn(s, 'social_capital', out);
}
function book(s: SimState, g: GoodId, profit: number, out: SimEvent[]) {
  s.profit[g] += profit;
  if (profit > 0) { s.traded = true; learn(s, 'spatial_arbitrage', out); }
  if (GOODS.filter((k) => s.profit[k] > 0).length >= 3) learn(s, 'comparative_advantage', out);
}
function settleLoan(s: SimState, out: SimEvent[]) {
  const l = s.loan!;
  s.cash -= l.owed; s.loan = null;
  if (s.day - l.day >= C.repayMinDays) gain(s, 6, out); // no reputation for borrow-and-return loops
  out.push({ t: 'ok', what: 'repaid' });
}
function caught(s: SimState, out: SimEvent[]) {
  const fine = Math.max(60, Math.ceil(cargoValue(s) * 0.5));
  for (const g of GOODS) s.inv[g] = 0;
  s.maryada = clampM(s.maryada - 20); s.heat += 2;
  out.push({ t: 'caught', fine });
  if (s.cash < fine) finish(s, 'banished', out); else s.cash -= fine;
}
function liquidate(s: SimState, need: number) {
  for (const g of [...GOODS].sort((a, b) => GOOD[b].base - GOOD[a].base))
    while (s.inv[g] > 0 && s.cash < need) { s.inv[g]--; s.cash += Math.floor(GOOD[g].base * 0.7); }
  while (s.cart > 0 && s.cash < need) { s.cash += Math.floor(CARTS[s.cart]!.price * 0.5); s.cart--; }
}
function makeContract(s: SimState): Contract {
  const pool = GOODS.filter((g) => s.maryada >= GOOD[g].minMaryada && (g !== 'horse' || s.cart > 0));
  const good = pool[Math.floor(roll(s) * pool.length)]!;
  const to = RING[Math.floor(roll(s) * RING.length)]!;
  const cart = CARTS[s.cart]!;
  const qty = good === 'horse' ? Math.max(1, cart.horses >> 1) : good === 'gem' ? Math.min(2, cart.gems)
    : Math.max(2, Math.floor((cart.cap * 0.5) / GOOD[good].weight));
  return { good, qty, to, byDay: s.day + 3, reward: Math.round(qty * GOOD[good].base * MULT[good][ix(to)]! * 1.15) };
}

function endDay(s: SimState, out: SimEvent[]) {
  // 1 costs · 2 spoilage · 3 reputation · 4 loan · 5 insolvency · 6 contract · 7 finale · 8 dawn
  const costs = dailyCost(s);
  if (s.cash < costs && netWorth(s) > 0) learn(s, 'liquidity_vs_solvency', out);
  s.cash -= costs;
  const spoiled: Partial<Record<GoodId, number>> = {};
  for (const g of GOODS) {
    let lost = 0;
    if (GOOD[g].spoil) for (let k = 0; k < s.inv[g]; k++) if (roll(s) < GOOD[g].spoil) lost++;
    if (lost) { s.inv[g] -= lost; spoiled[g] = lost; learn(s, 'carrying_cost', out); }
  }
  out.push({ t: 'dayEnded', costs, spoiled });
  if (s.traded) gain(s, 1, out);
  if (s.loan) {
    s.loan.owed = Math.ceil(s.loan.owed * (1 + C.loanRate));
    if (s.day - s.loan.day >= 3) learn(s, 'leverage_spiral', out);
    if (s.day >= s.loan.dueDay) {
      if (s.cash >= s.loan.owed) settleLoan(s, out);
      else {
        liquidate(s, s.loan.owed);
        const short = s.cash < s.loan.owed;
        s.cash = short ? 0 : s.cash - s.loan.owed;
        s.loan = null; s.defaults++; s.maryada = clampM(s.maryada - 25);
        if (short) s.destitute = true;
        out.push({ t: 'defaulted' });
      }
    }
  }
  if (s.cash < 0) { liquidate(s, 0); if (s.cash < 0) { s.cash = 0; s.destitute = true; } }
  if (s.contract && s.day >= s.contract.byDay) { s.contract = null; s.maryada = clampM(s.maryada - 8); }
  if (s.destitute && s.cash + cargoValue(s) >= C.recoverAt) s.destitute = false;
  if (s.destitute) out.push({ t: 'destitute' });
  if (s.day >= C.days) return finish(s, 'chandragiri', out);

  s.day++; s.watches = C.watches; s.traded = false;
  if (s.heat > 0 && s.day % 3 === 0) s.heat--;
  for (const g of GOODS) s.x[g] = s.x[g].map((v) => v * (1 - C.kappa) + gauss(s) * GOOD[g].sigma);
  if (s.rumour) {
    const { event, willHappen } = s.rumour;
    const e = EVENTS.find((k) => k.id === event)!;
    if (willHappen) {
      RING.forEach((d, i) => { if (e.at === 'all' || e.at.includes(d)) s.x[e.good][i]! += e.shock; });
      if (event === 'royal_preemption') learn(s, 'monopoly_preemption', out);
    } else learn(s, 'asymmetric_information', out);
    out.push({ t: 'news', event, happened: willHappen });
    s.rumour = null;
  }
  if (roll(s) < C.eventChance) {
    const pool = EVENTS.filter((e) => e.eras.includes(era(s.day)));
    s.rumour = { event: pool[Math.floor(roll(s) * pool.length)]!.id, willHappen: roll(s) < C.rumourTruth };
    out.push({ t: 'rumour', event: s.rumour.event });
  }
  if (s.day % 2 === 0 || !s.board) s.board = makeContract(s);
}
```

<!-- file: test/sim.test.ts -->
```ts
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { C, GOODS, RING } from '../src/sim/data.ts';
import { createGame, dispatch, netWorth } from '../src/sim/engine.ts';
import type { SimState } from '../src/sim/engine.ts';

const rich = (seed: number, p: Partial<SimState> = {}): SimState =>
  Object.assign(createGame(seed), { cash: 1e5, maryada: 100, cart: 2, loan: null }, p);

test('same seed and commands give the same state; state survives JSON', () => {
  const a = createGame(9);
  let b = createGame(9);
  for (let i = 0; i < 27; i++) { dispatch(a, { t: 'endDay' }); b = JSON.parse(JSON.stringify(b)); dispatch(b, { t: 'endDay' }); }
  assert.deepEqual(a, b);
});
test('buy then sell on the spot never profits', () => {
  for (let seed = 1; seed < 100; seed++) for (const at of RING) for (const good of GOODS) for (const qty of [1, 5, 40]) {
    const s = rich(seed, { at });
    dispatch(s, { t: 'buy', good, qty }); dispatch(s, { t: 'sell', good, qty });
    assert.ok(s.cash < 1e5, `${good} ${at} x${qty}`);
  }
});
test('borrow-and-return farms no reputation', () => {
  const s = rich(1, { maryada: 10 });
  for (let i = 0; i < 5; i++) { dispatch(s, { t: 'borrow', amount: 100 }); dispatch(s, { t: 'repay' }); }
  assert.equal(s.maryada, 10);
});
test('ending 1: insolvent, night road, caught -> banished', () => {
  const ends = Array.from({ length: 50 }, (_, i) => {
    const s = Object.assign(createGame(i), { destitute: true, cash: 0 });
    dispatch(s, { t: 'nightRun' });
    return s.ending;
  });
  assert.ok(ends.includes('banished') && ends.includes(null));
});
test('ending 2: the last day always ends in Chandragiri', () => {
  const s = rich(1);
  for (let i = 0; i < C.days; i++) dispatch(s, { t: 'endDay' });
  assert.equal(s.ending, 'chandragiri');
});
test('ending 3: the voyage needs window, place, worth and name', () => {
  const at = 'vitthala_bazaar' as const;
  for (const bad of [{ day: 20 }, { day: 26 }, { cash: 0, cart: 0 }, { maryada: 29 }, { at: 'hampi_bazaar' as const }]) {
    const s = rich(1, { at, day: 22, ...bad });
    dispatch(s, { t: 'acceptVoyage' });
    assert.equal(s.ending, null, JSON.stringify(bad));
  }
  const s = rich(1, { at, day: 22 });
  dispatch(s, { t: 'acceptVoyage' });
  assert.equal(s.ending, 'vesuvius');
});
test('ending 4: the council seat needs court day, place, worth, name, no debt, no heat', () => {
  const at = 'pan_supari' as const;
  const loan = { day: 18, principal: 10, owed: 10, dueDay: 23 };
  for (const bad of [{ day: 19 }, { cash: 3000 }, { maryada: 49 }, { heat: 1 }, { loan }]) {
    const s = rich(1, { at, day: 20, ...bad });
    dispatch(s, { t: 'acceptSeat' });
    assert.equal(s.ending, null, JSON.stringify(bad));
  }
  const s = rich(1, { at, day: 20 });
  dispatch(s, { t: 'acceptSeat' });
  assert.equal(s.ending, 'council');
});
test('doing nothing ruins you, but never soft-locks', () => {
  const s = createGame(3);
  let days = 0;
  while (!s.ending && days++ < 40) { if (s.destitute) dispatch(s, { t: 'porter' }); dispatch(s, { t: 'endDay' }); }
  assert.equal(s.ending, 'chandragiri');
  assert.ok(netWorth(s) < C.startCash);
});
```

`npm run balance` reproduces the table in §4.6 in about 25 seconds. Run it after any change to `data.ts`.

<!-- file: tools/balance.ts -->
```ts
// Balance harness: plays thousands of full runs per skill profile. Run with: npm run balance
import * as E from '../src/sim/engine.ts';
import { GOODS, GOOD, MULT, RING, CARTS, C } from '../src/sim/data.ts';
import type { GoodId, DistrictId } from '../src/sim/data.ts';
interface Prof {
  skill: number;
  info: number;
  loan: number;
  rep: boolean;
  cart: boolean;
  size: number;
  night: number;
  desp: number;
  con: boolean;
  passive?: boolean;
}
const B = { loan: 0, rep: false, cart: true, size: 0.7, night: 0, desp: 0.25, con: false };
const P: Record<string, Prof> = {
  idle: { ...B, skill: 0, info: 1, passive: true },
  random: { ...B, skill: 0, info: 1 },
  novice: { ...B, skill: 0.35, info: 0.25, con: true },
  casual: { ...B, skill: 0.65, info: 0.15, loan: 0.15, rep: true, size: 0.85, con: true },
  good: { ...B, skill: 0.9, info: 0.08, loan: 0.4, rep: true, size: 1, con: true },
  expert: { ...B, skill: 1, info: 0, loan: 1, rep: true, size: 1, con: true },
  gambler: { ...B, skill: 0.1, info: 0.5, loan: 1, cart: false, size: 1, night: 0.8, desp: 0.8 },
};
const next = (a: DistrictId, b: DistrictId) => {
  const i = RING.indexOf(a),
    f = (RING.indexOf(b) - i + 6) % 6;
  return RING[(i + (f <= 3 ? 1 : 5)) % 6]!;
};
let ins: Record<string, number> = {};
function run(seed: number, p: Prof) {
  const s = E.createGame(seed);
  const r = { rng: seed * 7 + 13 } as E.SimState;
  const R = () => E.roll(r);
  let w20 = 0,
    desp = 0;
  const D = (c: E.Command) => E.dispatch(s, c);
  const ok = (c: E.Command) => D(c)[0]?.t !== 'refused';
  while (!s.ending) {
    if (s.destitute) {
      desp = 1;
      D({ t: R() < p.desp ? 'nightRun' : 'porter' });
      if (!s.ending) D({ t: 'endDay' });
      continue;
    }
    if (p.passive) {
      D({ t: 'endDay' });
      continue;
    }
    const base = (g: GoodId, d: DistrictId) => GOOD[g].base * MULT[g][RING.indexOf(d)]!;
    const est = (g: GoodId, d: DistrictId) =>
      p.info < 0.2
        ? base(g, d) * Math.exp(E.midPrice(s, g, d) / base(g, d) - 1 + (R() - 0.5) * 2 * p.info)
        : base(g, d) * Math.exp((R() - 0.5) * 2 * p.info);
    const go = (to: DistrictId) => {
      while (s.at !== to && s.watches > 0 && !s.ending)
        if (!ok({ t: 'travel', to: next(s.at, to), night: R() < p.night })) {
          const g = GOODS.find((g) => s.inv[g]);
          if (!g || s.ending) break;
          D({ t: 'sell', good: g, qty: s.inv[g] });
          if (E.tollDue(s) > s.cash) break;
        }
    };
    let guard = 0;
    while (s.watches > 0 && !s.ending && guard++ < 8) {
      D({ t: 'deliverContract' });
      for (const g of GOODS)
        if (s.inv[g] && s.contract?.good !== g) {
          const be = Math.max(...RING.filter((d) => E.ringDistance(s.at, d) <= 2 && d !== s.at).map((d) => est(g, d) * 0.9));
          while (s.inv[g] > 0 && (E.sellPrice(s, g) >= be * 0.97 || (R() > p.skill && R() < 0.5))) D({ t: 'sell', good: g, qty: 1 });
        }
      if (s.loan && s.cash > s.loan.owed * 1.6) D({ t: 'repay' });
      const nx = CARTS[s.cart + 1];
      if (p.cart && nx && s.cash > nx.price * 2) D({ t: 'upgradeCart' });
      if (p.rep && s.maryada < C.seatMaryada && s.day > 3 && s.cash > E.endowCost(s) * 8) D({ t: 'endow' });
      if (p.loan && !s.loan && s.day < 18 && R() < p.loan * (p.rep ? 0.5 : 1)) D({ t: 'borrow', amount: E.creditLimit(s) * (p.rep ? 0.6 : 1) });
      if (E.seatOpen(s)) {
        w20 = E.netWorth(s);
        if (p.rep) {
          D({ t: 'acceptSeat' });
          break;
        }
      }
      if (E.voyageOpen(s)) {
        D({ t: 'acceptVoyage' });
        break;
      }
      const b = s.board;
      if (
        p.con &&
        b &&
        !s.contract &&
        b.to !== s.at &&
        b.reward > E.buyPrice(s, b.good) * b.qty * 1.12 &&
        s.cash > E.buyPrice(s, b.good) * b.qty * 1.15 &&
        E.ringDistance(s.at, b.to) <= s.watches
      ) {
        D({ t: 'acceptContract' });
        D({ t: 'buy', good: b.good, qty: b.qty - s.inv[b.good] });
        go(b.to);
        continue;
      }
      let plans: { g: GoodId | null; d: DistrictId; v: number; n: number }[] = [];
      for (const d of RING)
        if (d !== s.at) {
          const k = E.ringDistance(s.at, d);
          for (const g of GOODS) {
            if (s.maryada < GOOD[g].minMaryada) continue;
            const bp = E.buyPrice(s, g),
              sp = est(g, d) * 0.96;
            const c = CARTS[s.cart]!;
            let n = Math.floor((s.cash * 0.92 * p.size) / bp);
            n = Math.min(
              n,
              g === 'horse' ? c.horses - s.inv.horse : g === 'gem' ? c.gems - s.inv.gem : Math.floor((c.cap - E.load(s)) / GOOD[g].weight),
              Math.max(0, Math.floor(Math.log(sp / bp) / (2 * GOOD[g].impact))),
            );
            if (!p.skill) n = Math.floor((s.cash * 0.7) / bp);
            plans.push({
              g,
              d,
              v:
                (n * (sp * (1 - (n * GOOD[g].impact) / 2) - bp * (1 + (n * GOOD[g].impact) / 2)) -
                  k * GOOD[g].base * n * 0.02 -
                  GOOD[g].spoil * (k / 3) * n * bp) /
                k,
              n,
            });
          }
          plans.push({ g: null, d, v: GOODS.reduce((a, g) => a + s.inv[g] * (est(g, d) - E.sellPrice(s, g)), 0) / k - 1, n: 0 });
        }
      plans.sort((a, b) => b.v - a.v);
      let pl = R() < p.skill ? plans[0]! : plans[Math.floor(R() * plans.length)]!;
      if (p.rep && s.day === C.courtDay && s.at !== 'pan_supari' && E.netWorth(s) > C.seatWorth) pl = { g: null, d: 'pan_supari', v: 0, n: 0 };
      if (s.day >= C.voyageFrom && s.day <= C.voyageTo && s.at !== 'vitthala_bazaar' && E.netWorth(s) > C.voyageWorth) {
        D({ t: 'repay' });
        pl = { g: null, d: 'vitthala_bazaar', v: 0, n: 0 };
      }
      if (pl.g && pl.n > 0) D({ t: 'buy', good: pl.g, qty: pl.n });
      if (p.skill > 0.6 && s.cash > 50)
        for (const x of plans.slice(1, 8))
          if (x.d === pl.d && x.g && x.g !== pl.g && x.v > 0)
            D({ t: 'buy', good: x.g, qty: Math.min(x.n, Math.floor((s.cash * 0.8) / E.buyPrice(s, x.g))) });
      go(pl.d);
    }
    if (s.ending) break;
    if (s.loan && s.day >= s.loan.dueDay - 1) D({ t: 'repay' });
    if (s.day === 20) w20 = E.netWorth(s);
    D({ t: 'endDay' });
  }
  for (const i of s.insights) ins[i] = (ins[i] ?? 0) + 1;
  return { e: s.ending!, w20, m: s.maryada, desp, ins: s.insights.length };
}
const N = 2000,
  q = (a: number[], p: number) => a.sort((x, y) => x - y)[Math.floor(a.length * p)] ?? 0;
const show = (k: string, p: Prof) => {
  ins = {};
  const rs = Array.from({ length: N }, (_, i) => run(i + 1, p));
  const c = (e: string) => ((rs.filter((r) => r.e === e).length / N) * 100).toFixed(0).padStart(4);
  console.log(
    k.padEnd(9),
    'ban',
    c('banished'),
    'chan',
    c('chandragiri'),
    'ves',
    c('vesuvius'),
    'cou',
    c('council'),
    '| w20',
    [0.25, 0.5, 0.75]
      .map((x) =>
        q(
          rs.map((r) => r.w20),
          x,
        ),
      )
      .join('/'),
    'desp',
    ((rs.filter((r) => r.desp).length / N) * 100).toFixed(0),
    'mary',
    q(
      rs.map((r) => r.m),
      0.5,
    ),
    'ins',
    q(
      rs.map((r) => r.ins),
      0.5,
    ),
  );
  return ins;
};
for (const [k, p] of Object.entries(P)) {
  const i = show(k, p);
  if (k === 'casual') console.log(JSON.stringify(i));
}
for (const [n, o] of Object.entries({
  noloan: { loan: 0 },
  norep: { rep: false },
  nocart: { cart: false },
  nocontract: { con: false },
  noisy: { info: 0.3 },
}))
  show(n, { ...P.good!, ...o });
let bad = 0,
  tot = 0;
for (let seed = 1; seed < 400; seed++)
  for (const d of RING)
    for (const g of GOODS)
      for (const n of [1, 5, 40]) {
        const s = E.createGame(seed);
        s.cash = 1e6;
        s.maryada = 100;
        s.cart = 2;
        s.at = d;
        E.dispatch(s, { t: 'buy', good: g, qty: n });
        E.dispatch(s, { t: 'sell', good: g, qty: n });
        tot++;
        if (s.cash >= 1e6) bad++;
      }
console.log('roundtrips', tot, 'profitable', bad);
const a = E.createGame(9),
  b = E.createGame(9);
for (let i = 0; i < 27; i++) {
  E.dispatch(a, { t: 'endDay' });
  E.dispatch(b, { t: 'endDay' });
}
console.log('determinism', JSON.stringify(a) === JSON.stringify(b));
```

## Appendix B. City layout (tested)

The tests prove that no footprints overlap, every shop front and gate can be reached on foot, and no toll gate can be bypassed.

<!-- file: src/world/layout.ts -->
```ts
import type { ModelId } from '../models/types.ts';
import type { DistrictId, GoodId } from '../sim/data.ts';

/** Screen-up is geographic WEST (−z); screen-right is NORTH (+x). The player walks up Hampi Bazaar toward the gopuram. */
export const WORLD = { minX: -52, maxX: 52, minZ: -52, maxZ: 52 };
/** Tungabhadra: x >= RIVER_X is water and never walkable. */
export const RIVER_X = 41;
const Q = Math.PI / 2;

export interface Place { m: ModelId; x: number; z: number; ry?: number; variant?: string; seed?: number }
export interface District { id: DistrictId; label: string; signature: GoodId; x: number; z: number; w: number; d: number; spawn: [number, number] }

export const DISTRICTS: readonly District[] = [
  { id: 'hampi_bazaar',    label: 'Hampi Bazaar',    signature: 'pepper',    x: 20,  z: -31, w: 32, d: 38, spawn: [20, -18] },
  { id: 'krishna_bazaar',  label: 'Krishna Bazaar',  signature: 'textile',   x: -24, z: -32, w: 32, d: 32, spawn: [-22, -22] },
  { id: 'pan_supari',      label: 'Pan Supari',      signature: 'betel',     x: -32, z: 4,   w: 38, d: 34, spawn: [-22, 4] },
  { id: 'moorish_quarter', label: 'Moorish Quarter', signature: 'porcelain', x: -26, z: 41,  w: 40, d: 18, spawn: [-18, 41] },
  { id: 'vitthala_bazaar', label: 'Vitthala Bazaar', signature: 'horse',     x: 24,  z: 41,  w: 32, d: 20, spawn: [20, 41] },
  { id: 'soolai_bazaar',   label: 'Soolai Bazaar',   signature: 'gem',       x: 24,  z: 4,   w: 28, d: 26, spawn: [20, 4] },
];

/** Crossing a portal line is one sim 'travel'. gate = Sunka toll. Index i joins RING[i] and RING[i+1]. */
export interface Portal { x: number; z: number; axis: 'x' | 'z'; half: number; gate?: 'domed' | 'bhima' | 'talarigatta' }
export const PORTALS: readonly Portal[] = [
  { x: -2,  z: -24, axis: 'x', half: 3 },                      // hampi  <-> krishna
  { x: -22, z: -15, axis: 'z', half: 3 },                      // krishna <-> pan supari
  { x: -22, z: 26,  axis: 'z', half: 7, gate: 'domed' },       // pan supari <-> moorish
  { x: 1,   z: 41,  axis: 'x', half: 7, gate: 'bhima' },       // moorish <-> vitthala
  { x: 20,  z: 24,  axis: 'z', half: 7, gate: 'talarigatta' }, // vitthala <-> soolai
  { x: 20,  z: -10, axis: 'z', half: 3 },                      // soolai <-> hampi
];

/**
 * Impassable lines [x0, z0, x1, z1], thickness BARRIER_T. With the portals they split the city into six sealed
 * districts, so a toll gate cannot be walked around. The world builder dresses 'wall' lines with wall_segment
 * and 'rock' lines with boulder_cluster instances.
 */
export const BARRIER_T = 1.6;
export interface Barrier { kind: 'wall' | 'rock'; line: readonly [number, number, number, number] }
export const BARRIERS: readonly Barrier[] = [
  { kind: 'rock', line: [-2, -52, -2, -27] },  { kind: 'rock', line: [-2, -21, -2, 26] },  // Krishna ridge, Matanga spine
  { kind: 'rock', line: [-52, -15, -25, -15] }, { kind: 'rock', line: [-19, -15, -2, -15] },
  { kind: 'rock', line: [-2, -10, 17, -10] },  { kind: 'rock', line: [23, -10, 41, -10] },
  { kind: 'wall', line: [-52, 26, -29, 26] },  { kind: 'wall', line: [-15, 26, 1, 26] },   // Domed Gate wall
  { kind: 'wall', line: [1, 26, 1, 34] },      { kind: 'wall', line: [1, 48, 1, 52] },      // Bhima's Gate wall
  { kind: 'wall', line: [-2, 24, 13, 24] },    { kind: 'wall', line: [27, 24, 41, 24] },    // Talarigatta wall
];

/** Road centrelines, drawn into the terrain and kept free of scatter. width 5. */
export const ROADS: readonly (readonly [number, number])[][] = [
  [[20, -38], [20, 41], [-22, 41], [-22, -24], [20, -24]],
  [[20, -38], [20, -50]],
];

const mandapas = (x: number, ry: number, zs: number[]): Place[] => zs.map((z) => ({ m: 'bazaar_mandapa', x, z, ry }));

export const PLACES: readonly Place[] = [
  // Hampi Bazaar
  { m: 'gopuram_virupaksha', x: 20, z: -44 },
  ...mandapas(13, Q, [-36, -17]), ...mandapas(27, -Q, [-36, -28, -20]),
  { m: 'stall_spice', x: 25.5, z: -12.8, ry: -Q }, { m: 'guild_hall', x: 5.5, z: -31 },
  { m: 'npc_guild_elder', x: 11.5, z: -27 },
  // Krishna Bazaar
  { m: 'stall_textile', x: -15.5, z: -29 }, { m: 'stall_betel', x: -29, z: -29 },
  ...mandapas(-30, Q, [-21]), { m: 'warehouse', x: -22, z: -37 },
  // Pan Supari / Royal Centre
  { m: 'elephant_stables', x: -38, z: -10 }, { m: 'lotus_mahal', x: -34, z: 1 },
  { m: 'mahanavami_dibba', x: -44, z: 14 }, { m: 'stepped_tank', x: -31, z: 14 }, { m: 'aqueduct', x: -31, z: 20.2 },
  { m: 'stall_betel', x: -16.5, z: 2, ry: -Q }, { m: 'npc_royal_guard', x: -26, z: 6 }, { m: 'npc_scholar_poet', x: -24.5, z: 9 },
  { m: 'gateway_zigzag', x: -22, z: 26, variant: 'domed' },
  // Moorish Quarter
  { m: 'nine_domed_mosque', x: -36, z: 37 }, { m: 'moorish_watchtower', x: -44, z: 37 },
  { m: 'stall_porcelain', x: -13, z: 36.8 }, { m: 'npc_persian', x: -9.5, z: 37.2 },
  { m: 'gateway_zigzag', x: 1, z: 41, ry: Q, variant: 'bhima' },
  // Vitthala Bazaar
  { m: 'stone_chariot', x: 28, z: 35 }, { m: 'stall_horse', x: 35, z: 44, ry: -Q },
  { m: 'npc_portuguese', x: 30, z: 40.5 }, { m: 'npc_italian', x: 24, z: 46 }, { m: 'warhorse', x: 27, z: 46 },
  { m: 'gateway_zigzag', x: 20, z: 24, variant: 'talarigatta' }, { m: 'coracle', x: 46, z: 34 },
  // Soolai Bazaar
  ...mandapas(27, -Q, [-2, 6]), ...mandapas(13, Q, [6]), { m: 'stall_gem', x: 14.5, z: -2, ry: Q },
  // Matanga Hill, the hub of the ring
  { m: 'boulder_ridge', x: -6, z: -10, variant: 'a' }, { m: 'boulder_ridge', x: 4, z: -2, variant: 'b', ry: 0.5 },
  { m: 'boulder_ridge', x: -8, z: 3, variant: 'c', ry: -0.4 }, { m: 'boulder_ridge', x: 2, z: 12, variant: 'a', ry: 0.2 },
  { m: 'boulder_ridge', x: -8, z: 22, variant: 'b' }, { m: 'boulder_ridge', x: 5, z: 24, variant: 'c', ry: Q },
];
```

<!-- file: test/layout.test.ts -->
```ts
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CATALOG } from '../src/models/catalog.ts';
import type { ModelMeta } from '../src/models/types.ts';
import { BARRIERS, BARRIER_T, DISTRICTS, PLACES, PORTALS, RIVER_X, WORLD } from '../src/world/layout.ts';
import { RING } from '../src/sim/data.ts';

interface R { id: string; x0: number; x1: number; z0: number; z1: number }
const rect = (id: string, px: number, pz: number, ry: number, c: { x: number; z: number; w: number; d: number }): R => {
  const cs = Math.cos(ry), sn = Math.sin(ry);
  const pts = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => {
    const x = c.x + (i! * c.w) / 2, z = c.z + (j! * c.d) / 2;
    return [px + x * cs + z * sn, pz - x * sn + z * cs];
  });
  const xs = pts.map((p) => p[0]!), zs = pts.map((p) => p[1]!);
  return { id, x0: Math.min(...xs), x1: Math.max(...xs), z0: Math.min(...zs), z1: Math.max(...zs) };
};
const meta = (id: string) => (CATALOG as Record<string, ModelMeta>)[id]!;

test('footprints do not overlap (ridges may)', () => {
  const rs = PLACES.filter((p) => p.m !== 'boulder_ridge').map((p) => rect(`${p.m}@${p.x},${p.z}`, p.x, p.z, p.ry ?? 0, { x: 0, z: 0, w: meta(p.m).w, d: meta(p.m).d }));
  const hits: string[] = [];
  rs.forEach((a, i) => rs.slice(i + 1).forEach((b) => {
    if (a.x0 < b.x1 - 0.01 && b.x0 < a.x1 - 0.01 && a.z0 < b.z1 - 0.01 && b.z0 < a.z1 - 0.01) hits.push(`${a.id} x ${b.id}`);
  }));
  assert.deepEqual(hits, []);
});

const T = BARRIER_T / 2;
const barriers: R[] = BARRIERS.map(({ line: [x0, z0, x1, z1] }) => x0 === x1
  ? { id: 'barrier', x0: x0 - T, x1: x1 + T, z0, z1 } : { id: 'barrier', x0, x1, z0: z0 - T, z1: z1 + T });
const solids = [...barriers, ...PLACES.flatMap((p) => meta(p.m).colliders.map((c) => rect(p.m, p.x, p.z, p.ry ?? 0, c)))];
const key = (x: number, z: number) => `${x},${z}`;
/** Flood fill for a player of radius 0.4 on a 0.5 grid. */
function reach(start: readonly [number, number], extra: R[] = []): Set<string> {
  const r = 0.4, step = 0.5, all = [...solids, ...extra];
  const blocked = (x: number, z: number) => x < WORLD.minX || x > RIVER_X || z < WORLD.minZ || z > WORLD.maxZ ||
    all.some((s) => x > s.x0 - r && x < s.x1 + r && z > s.z0 - r && z < s.z1 + r);
  const seen = new Set([key(...start)]), queue: [number, number][] = [[...start]];
  while (queue.length) {
    const [x, z] = queue.pop()!;
    for (const [dx, dz] of [[step, 0], [-step, 0], [0, step], [0, -step]] as const) {
      const k = key(x + dx, z + dz);
      if (!seen.has(k) && !blocked(x + dx, z + dz)) { seen.add(k); queue.push([x + dx, z + dz]); }
    }
  }
  return seen;
}

test('barriers stay clear of models', () => {
  const hits = PLACES.filter((p) => p.m !== 'boulder_ridge').flatMap((p) => {
    const a = rect(p.m, p.x, p.z, p.ry ?? 0, { x: 0, z: 0, w: meta(p.m).w, d: meta(p.m).d });
    return barriers.filter((b) => a.x0 < b.x1 - 0.01 && b.x0 < a.x1 - 0.01 && a.z0 < b.z1 - 0.01 && b.z0 < a.z1 - 0.01).map((b) => `${a.id} x ${b.x0},${b.z0}`);
  });
  assert.deepEqual(hits, []);
});

test('every spawn, shop front and gate is reachable on foot', () => {
  const seen = reach(DISTRICTS[0]!.spawn), missing: string[] = [];
  for (const d of DISTRICTS) if (!seen.has(key(...d.spawn))) missing.push(`spawn ${d.id}`);
  for (const p of PLACES) if (/^(stall_|npc_|guild_hall)/.test(p.m)) {
    const f = meta(p.m).d / 2 + 1, ry = p.ry ?? 0;
    const x = Math.round((p.x + Math.sin(ry) * f) * 2) / 2, z = Math.round((p.z + Math.cos(ry) * f) * 2) / 2;
    if (!seen.has(key(x, z))) missing.push(`${p.m} front ${x},${z}`);
  }
  for (const p of PORTALS) if (!seen.has(key(p.x, p.z))) missing.push(`portal ${p.x},${p.z}`);
  assert.deepEqual(missing, []);
});

test('districts are sealed: portals are the only way through', () => {
  const closed: R[] = PORTALS.map((p) => p.axis === 'x'
    ? { id: 'portal', x0: p.x - 0.5, x1: p.x + 0.5, z0: p.z - p.half, z1: p.z + p.half }
    : { id: 'portal', x0: p.x - p.half, x1: p.x + p.half, z0: p.z - 0.5, z1: p.z + 0.5 });
  const leaks = DISTRICTS.flatMap((a) => {
    const seen = reach(a.spawn, closed);
    return DISTRICTS.filter((b) => b !== a && seen.has(key(...b.spawn))).map((b) => `${a.id} -> ${b.id}`);
  });
  assert.deepEqual(leaks, []);
});
```

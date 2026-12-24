# Scales of Pampapura

A compact, offline-first 3D diorama trading and economics RPG set in **Pampapura (Vijayanagara / Hampi)** on the eve of Emperor Krishnadevaraya's reign.

**Play & Install Offline (PWA):** https://hampi.vinith.in/

Inspired by classic handheld trading RPGs and the physical relief models at the Archaeological Survey of India (ASI) Museum in Kamalapura, *Scales of Pampapura* puts you in the sandals of a commoner starting with **60 pana and zero debt** in one of the wealthiest trading cities of the 16th-century world—where every decision in labour, hiring, credit, customs tolls, and reputation carries real consequences.

---

## Core Ideas & Free-Market Mechanics

- **Two Ways to Play:** **⚖ Game Mode** is the trading challenge. **📜 Story Mode** is a walk through history: 300 pana, a royal stipend against ruin, every road and gate open and free, and `📖 Wonders X/17` to collect on the way to becoming the *Imperial Chronicler*.
- **ಕನ್ನಡ / English:** One tap on the title screen or in the Ledger switches every word. Both languages are in the bundle and use the system's own fonts, so nothing is downloaded.
- **Nobody Has to Read:** A golden arrow and a beam of light lead to whatever the current level is about, `▼ BUY` and `▲ SELL!` mark good prices, and the next button to press glows. Every story card is one headline and one sentence of at most 14 words; a test counts them.
- **A Year in Four Seasons:** A campaign lasts 112 days: summer, monsoon, the Mahanavami festival and the harvest, 28 days each. The seasons shift demand across the city, and the monsoon doubles the ferry fare.
- **Twenty Levels, Four Acts:** Each level is a short goal and a new piece of story. It ends when the goal is met, or by itself on a set day, so nobody is ever stuck. Acts I and II fill the first 20 days; Acts III and IV stretch across the rest of the year.
  - **1–5 First Footsteps:** First coin, first sack of pepper, the road to Krishna Bazaar, then the upper city, helpers and gems.
  - **6–12 A Rising Name:** Hemakuta Hill, the Royal Centre, guild contracts, and through the fortified **Sunka Toll Gates** to Portuguese, Italian, Persian and Ming Chinese merchants (`porcelain`, `warhorses`) and *Hundi* credit.
  - **13–17 Fortune and Faction:** Bigger carts, bigger sums, and every faction in the city wanting your coin.
  - **18–20 Destiny:** The Imperial Court on Day 84, the ship on Days 85–98, and the long dusk to Day 112.
- **Four Crossroads:** On Levels 5, 10, 14 and 17 you take a side: court, voyage, night road or open road. Each side pays or costs something at once, changes the story that follows, and never locks any of Game Mode's four endings.
- **Monuments With Something To Do:** Light a lamp, keep the temple accounts, groom the Raya's elephants, guide pilgrims around Vitthala: one or two small deeds at each, once a day, for a little coin or *Maryada*.
- **Four Game Mode Endings:**
  1. **Banished Beyond the Granite Walls:** Bankruptcy pushes you into smuggling past the customs gates until you are caught.
  2. **The Long Road to Chandragiri:** Survive to Day 112 without reaching imperial standing and join the migration south as the empire declines.
  3. **Voyage to the Smoking Mountain:** Build enough wealth and standing, then board at Vitthala Bazaar on Days 85–98 to sail west with a Venetian factor toward Vesuvius.
  4. **A Seat on the Council of Eight:** Reach high net worth, spotless *Maryada* (reputation), zero debt, and zero heat, and be at Pan Supari & Royal Centre on Imperial Court Day (Day 84).
- **Story Mode's Own Ending — The Imperial Chronicler:** See all 17 Wonders, then seal the chronicle. A Story Mode year that reaches Day 112 with all 17 seen also ends this way; one that does not ends on the road to Chandragiri.
- **Vijayanagara Architecture & Civic Engineering:** Explore a North-Up Hampi Valley diorama featuring Virupaksha Gopuram, the Stone Chariot, Lotus Mahal, Elephant Stables, Mahanavami Dibba, Stepped Tank, Hiriya Canal & Stone Aqueduct, Nine-Domed Mosque, Hemakuta Hill, fortified zigzag gateways, Anegundi Citadel and the Kamalapura Gatehouse: 17 inspectable Architectural Wonders, each with a **📖 Read History** fold drawn from travellers, inscriptions and excavations.
- **Procedural & Tiny (under 256 kB gzipped):** Zero external 3D models, textures, fonts, or audio files. All 38 3D models are procedural Three.js geometry and all 5 adaptive Carnatic/Deccan raga themes (with ceremonial nagaswaram, bheri drums, kombu horns, gamaka bends, and stingers) are synthesized live with the Web Audio API.
- **Desktop + Mobile Handheld PWA:** Plays with keyboard/mouse on desktop or a GameBoy-style bottom touch deck on mobile, and caches itself completely for **100% offline play** via Service Worker.

---

## Running Locally

Tested with Node.js 26.

```bash
npm ci
npm run dev        # Start local Vite dev server
npm run check      # Typecheck + all unit/layout/model/music/PWA/QA tests + production build
npm run preview    # Preview production offline PWA build locally
npm run balance    # Run 2,000-seed Monte Carlo economic balance simulation
```

### Debug & Inspection Views
- `/?view=map` — Free-camera 3D museum relief table overview
- `/?view=gallery` — Interactive 3D procedural model gallery
- `/?seed=1509` — Launch a deterministic seed

---

## Deploying as an Offline PWA on GitHub Pages

`npm run build` outputs a self-contained static bundle in `dist/` (including `sw.js`, `manifest.webmanifest`, icons, `.nojekyll`, and `CNAME`). The game is served at the custom domain `hampi.vinith.in`, set in `public/CNAME`; the old `vineethsudhir.github.io/scales-of-pampapura/` address redirects there.

1. Run `npm run check` and publish the contents of `dist/` to the root of `gh-pages`, `CNAME` included, so Pages keeps serving `hampi.vinith.in`. Forks should remove or replace `public/CNAME`.
2. Open the published HTTPS URL once, then use **Install App** (Android/Desktop Chrome) or **Share → Add to Home Screen** (iOS Safari) to play completely offline.

---

## Historical Accuracy & Creative License

The game draws on historical accounts of Vijayanagara trade, coinage (*Varaha* / *Hana* / *Pana*), *Ayyavole 500* and *Manigramam* guilds, *Hundi* credit, *Sunka* transit tolls, Haridasa musical traditions, and ASI archaeological surveys (strictly omitting New World goods such as chillies, tomatoes, potatoes, or tobacco).

A few narrative compressions are intentional and flagged in-game:
- The historical *Ashtadiggajas* were eight court poets rather than a merchant council; Ending 4 playfully borrows the title for an imperial advisory council.
- The Kamalapura Gatehouse stands on a real road, but the building itself is modelled on other surviving gates.
- The historical move of the capital to Chandragiri followed the 1565 Battle of Talikota (decades after Krishnadevaraya's reign).
- The Pompeii/Vesuvius voyage ending is a dramatic historical flourish.

See [`docs/historical_research.md`](docs/historical_research.md), [`docs/music_research.md`](docs/music_research.md), and [`docs/museum_exhibit_notes.md`](docs/museum_exhibit_notes.md) for detailed references.

---

## License

MIT — see [`LICENSE`](LICENSE).

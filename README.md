# Scales of Pampapura

A compact, offline-first 3D diorama trading and economics RPG set in **Pampapura (Vijayanagara / Hampi)** on the eve of Emperor Krishnadevaraya's reign.

**Play & Install Offline (PWA):** https://vineethsudhir.github.io/scales-of-pampapura/

Inspired by classic handheld trading RPGs and the physical relief models at the Archaeological Survey of India (ASI) Museum in Kamalapura, *Scales of Pampapura* puts you in the sandals of a commoner starting with **60 pana and zero debt** in one of the wealthiest trading cities of the 16th-century world—where every decision in labour, hiring, credit, customs tolls, and reputation carries real consequences.

---

## Core Ideas & Free-Market Mechanics

- **Progressive Learning Loop:**
  - **Stage 0 (Hampi Bazaar):** Start debt-free in one market. Trade time for wages, buy your first starter cargo, and learn watches and prices without clutter.
  - **Stage 1 (Internal Bazaars & Hiring):** Unlock five local districts (Hampi Bazaar, Krishna Canal Farms, Soolai Bazaar, Moorish Quarter, and Royal Centre / Pan Supari) and hire NPC workers—learning the asymmetric risk of paying **fixed daily wages** against **variable market revenue**.
  - **Stage 2 (International Exchange & Credit):** Unlock *Hundi* guild credit and cross the fortified **Sunka Toll Gates** (Talarigatta Gate & Bhima's Gate) into **Vitthala International Bazaar**, where Portuguese, Italian, Persian, and Ming Chinese merchants trade high-value imports (`porcelain`, `warhorses`).
- **Four Distinct Endings:**
  1. **Banished Beyond the Granite Walls:** Bankruptcy pushes you into smuggling past the customs gates until you are caught.
  2. **The Long Road to Chandragiri:** Survive to Day 28 without reaching imperial standing and join the migration south as the empire declines.
  3. **Voyage to the Smoking Mountain:** Build enough wealth and standing to sail west with a Venetian factor toward Vesuvius.
  4. **A Seat on the Council of Eight:** Reach high net worth, spotless *Maryada* (reputation), zero debt, and zero heat by Imperial Court Day (Day 20).
- **Vijayanagara Architecture & Civic Engineering:** Explore a North-Up Hampi Valley diorama featuring Virupaksha Gopuram, the Stone Chariot, Lotus Mahal, Elephant Stables, Mahanavami Dibba, Stepped Tank, Hiriya Canal & Stone Aqueduct, Nine-Domed Mosque, fortified zigzag gateways, and 10 inspectable Architectural Wonders.
- **Procedural & Tiny (~210 KB gzipped):** Zero external 3D models, textures, fonts, or audio files. All 38 3D models are procedural Three.js geometry and all 6 adaptive Carnatic/Deccan raga themes are synthesized live with the Web Audio API.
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

`npm run build` outputs a self-contained static bundle in `dist/` (including `sw.js`, `manifest.webmanifest`, icons, `.nojekyll`, and `CNAME`):

1. Run `npm run check` and publish the contents of `dist/` to the root of `gh-pages`. Omit `CNAME` until `hampi.vinith.in` points to `vineethsudhir.github.io` and the custom domain is configured in Pages. Forks should remove or replace `public/CNAME`.
2. Open the published HTTPS URL once, then use **Install App** (Android/Desktop Chrome) or **Share → Add to Home Screen** (iOS Safari) to play completely offline.

---

## Historical Accuracy & Creative License

The game draws on historical accounts of Vijayanagara trade, coinage (*Varaha* / *Hana* / *Pana*), *Ayyavole 500* and *Manigramam* guilds, *Hundi* credit, *Sunka* transit tolls, Haridasa musical traditions, and ASI archaeological surveys (strictly omitting New World goods such as chillies, tomatoes, potatoes, or tobacco).

A few narrative compressions are intentional and flagged in-game:
- The historical *Ashtadiggajas* were eight court poets rather than a merchant council; Ending 4 playfully borrows the title for an imperial advisory council.
- The historical move of the capital to Chandragiri followed the 1565 Battle of Talikota (decades after Krishnadevaraya's reign).
- The Pompeii/Vesuvius voyage ending is a dramatic historical flourish.

See [`docs/historical_research.md`](docs/historical_research.md), [`docs/music_research.md`](docs/music_research.md), and [`docs/museum_exhibit_notes.md`](docs/museum_exhibit_notes.md) for detailed references.

---

## License

MIT — see [`LICENSE`](LICENSE).

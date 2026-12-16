# Expanding Scales of Pampapura to a Geographically Accurate Full-Valley Map

This blueprint outlines how to scale **Scales of Pampapura** from the compact 6-district diorama ring into a **geographically faithful, full-valley reconstruction of Vijayanagara (Pampapura)** aligned with the **53-landmark ASI Museum Hampi Valley Model** (32 sq km) and the **24-structure Royal Centre Excavation Model**.

---

## 1. The Core Challenge: Real Geography vs. Joyful Game Scale

The real Hampi Valley spans **~6 km east–west × ~5.5 km north–south** (32 sq km). At real 1:1 walking speed (1.4 m/s), walking from Virupaksha Temple to the Royal Centre (~2.8 km) would take **33 real minutes**.

To preserve **100% authentic spatial relationships, sightlines, and urban planning** while keeping travel crisp (15–35 seconds between major districts):

### Dual-Scale ("Diorama Warp") Projection
Instead of shrinking buildings to ant size or distorting compass bearings, use a **piecewise monotonic coordinate projection**:
1. **True Geographic Orientation (North-Up):** Re-orient the expanded map so **North = `-Z` (screen up)** and **East = `+X` (screen right)**, matching the ASI Museum compass directly:
   - **North Edge:** Anjanadri Hill (#52), Anegundi Citadel (#53), and the winding **Tungabhadra River** gorge.
   - **Northwest (Sacred Centre West):** Virupaksha (#1), Manamatha Honda (#2), **Hampi Bazaar (#3)** running ENE to the Monolithic Bull (#4), flanked south by Hemakuta Hill (#5) and the Ganesha monoliths (#6–#7).
   - **West-Central:** **Krishna Temple (#8)**, **Krishna Bazaar (#9)** with its stepped pushkarani, Badavilinga (#10), Lakshmi Narasimha (#11), and irrigated **Kadirampura (#49)** paddy canals.
   - **Central Pivot:** **Matanga Hill (#14)** — the dramatic boulder citadel you can literally see over rooftops from every quarter — with **Achyutaraya Temple (#15)** and **Soolai Bazaar (#16)** nestled in the valley immediately east/north of Matanga.
   - **Northeast Riverbend:** Kodanda Rama (#17), Rushyamuka Hillock (#18), Ancient Bridge (#19), Purandara Mandapa (#20), **Vitthala Temple (#21)**, **Vitthala Bazaar (#22)**, and **Talarigatta Gate (#24)** cutting through the granite boulder ridge.
   - **East Fortified Corridor:** Malyavanta Raghunatha (#25), **Bhima's Gateway (#26)**, and **Domed Gate (#27)** guarding the eastern approach roads.
   - **Southeast (Royal Centre):** High enclosed granite walls with zigzag guard entrances containing **Hazara Ramachandra (#40)**, **Pan Supari Bazaar**, **King's Audience Hall (#38)**, **Mahanavami Dibba (#35)**, **Aqueduct & Stepped Tank (#36)**, **Great Tank (#37)**, **Dannaika's Enclosure (#43)**, **Zenana Enclosure (#44)**, **Lotus Mahal (#45)**, **Treasury (#46)**, **Elephant's Stables (#47)**, **Nine-Domed Mosque & Watchtower**, **Queen's Bath (#34)**, and **Octagonal Bath (#33)**.
   - **South Agricultural & Caravan Gate:** **Kamalapura Tank (#50)**, **Kamalapura Village (#30)**, **Pattabhirama Temple (#28)**, and the southern trunk road toward Penukonda & **Chandragiri**.

2. **Two Compression Ratios:**
   - **Hero Precincts (Bazaars, Temple Courtyards, Royal Enclosures):** `1 : 1.5` scale (~1 unit ≈ 1.5 m) so pillared mandapas, stalls, zigzag gateways, and crowds feel rich and human-scaled.
   - **Connecting Corridors (Canal Farmland, Boulder Dykes, Outer Fort Walls):** `1 : 12` to `1 : 18` scale so the 32 sq km valley compresses cleanly into a **`480 × 440` world-unit** diorama (~4.5× the prototype's linear span) without losing a single landmark or sightline!

---

## 2. Data-Driven Valley Blueprint (Ready for Your Scale Interpretation)

To make plugging in your exact scale interpretation effortless, replace hardcoded coordinates in `src/world/layout.ts` with a single declarative blueprint file: `src/world/valley_blueprint.json`.

```jsonc
{
  "meta": {
    "source": "ASI Museum Hampi Valley Model (1976, 1in:50ft) + User Scale Interpretation",
    "worldBounds": { "minX": -240, "maxX": 240, "minZ": -220, "maxZ": 220 },
    "northAngleRad": 0,
    "precinctScale": 1.5,
    "corridorScale": 14.0
  },
  "geology": {
    "boulderDykes": [
      { "id": "hemakuta_ridge", "points": [[-170, -60], [-145, -35]], "height": 9 },
      { "id": "matanga_massif", "points": [[-40, -55], [-10, -35], [15, -60]], "height": 18 },
      { "id": "talarigatta_dyke", "points": [[45, -135], [75, -80], [95, -20]], "height": 14 }
    ],
    "tungabhadraRiver": {
      "width": 22,
      "centerline": [[-240, -105], [-160, -130], [-70, -145], [20, -165], [120, -150], [240, -125]]
    },
    "canals": [
      { "id": "turuttu_canal", "points": [[-220, -75], [-130, -15], [-40, 45], [55, 110]], "width": 3.5 },
      { "id": "royal_aqueduct_feeder", "points": [[-15, 65], [48, 82], [62, 92]], "elevated": true }
    ]
  },
  "fortificationRings": [
    // Abdur Razzaq famously recorded 7 nested defensive lines combining boulder dykes & dry-fitted walls
    { "ring": 1, "name": "Royal Enclosure Wall", "gates": ["pan_supari_gate", "west_royal_gate"] },
    { "ring": 2, "name": "Urban Core Rampart", "gates": ["talarigatta_gate", "bhima_gate", "domed_gate", "kamalapura_gate"] },
    { "ring": 3, "name": "Irrigated Valley Outer Wall", "gates": ["kadirampura_gate", "anegundi_ferry"] }
  ],
  "landmarks": [
    // Keyed 1..53 directly to the ASI Museum plaque!
    { "asiId": 1, "id": "virupaksha", "model": "gopuram_virupaksha", "x": -185, "z": -95, "ry": 1.57, "zone": "hampi_bazaar", "builtYear": 1350 },
    { "asiId": 3, "id": "hampi_bazaar_avenue", "kind": "colonade_street", "from": [-170, -95], "to": [-95, -88], "zone": "hampi_bazaar" },
    { "asiId": 35, "id": "mahanavami_dibba", "model": "mahanavami_dibba", "x": 68, "z": 95, "zone": "royal_centre", "builtYear": 1513 },
    { "asiId": 36, "id": "stepped_tank", "model": "stepped_tank", "x": 62, "z": 106, "zone": "royal_centre", "builtYear": 1515 }
  ]
}
```

Once you share your scale interpretation (whether as a sketch, grid, or distance table), we drop your values straight into `valley_blueprint.json`, and a deterministic compiler (`tools/compile-valley.ts`) generates:
- Walkable terrain height/tint chunks,
- Continuous snaking granite fortification walls that climb over boulder dykes,
- Non-overlapping landmark footprints and S-bend toll gates,
- Automated reachability & toll-seal verification (`test/layout.test.ts`).

---

## 3. Technical Architecture for a 5× Larger Valley (60 FPS on Mobile & Browser)

Expanding from `104×104` to `480×440` with all 53 landmarks requires **four focused upgrades** — zero engine rewrites:

1. **Spatial Chunk Streaming (`8 × 8` chunks of `60 × 60` units):**
   - Split terrain, instanced boulder ridges, trees, and bazaar mandapas into spatial chunks.
   - Keep only the active `3 × 3` neighborhood around the player at full detail (`~90` draw calls); render distant chunks with merged low-poly silhouettes for the **Museum Table Overview (`M`)** and **Matanga Hill Vista**.
2. **Continuous Heightfield + Terraced Precincts:**
   - Replace flat `y = 0` terrain with a sculpted elevation grid:
     - Tungabhadra River gorge at `y = -2.0`,
     - Irrigated paddy terraces & canals at `y = 0.0`,
     - Sacred temple plinths & bazaars at `y = +0.5 .. +1.5`,
     - Hemakuta, Matanga, and Malyavanta granite outcrops rising smoothly to `y = +12 .. +24` with walkable stepped stone paths up Matanga Hill for a breathtaking panoramic viewpoint!
3. **Working Hydraulic & Civic Engineering Layer:**
   - Animate shimmering water flowing along the **Turuttu Canal** and **elevated stone aqueducts** directly into the **Stepped Tank**, **Queen's Bath**, and **Krishna Pushkarani**, visually teaching how Vijayanagara sustained ~500,000 people in a dry boulder valley.
   - Add **era construction phases** using each landmark's `builtYear`: e.g., in Era I (1505–1509), Krishna Temple (#8) and the Great Narasimha (#11) are quarry yards / bamboo scaffolding; in Era II (1509–1529), they stand completed and bustling; in Era III, Achyutaraya (#15) rises while outer stalls shutter.
4. **Tiered Transit & Navigation:**
   - Keep walking crisp inside every precinct, plus add **in-world transit amenities** authentic to the empire:
     - **Tungabhadra Coracle Ferries** (Vitthala ↔ Anegundi ↔ Kodanda Rama),
     - **Ox-Cart Caravan Posts** along the main ring roads (fast-travel between discovered bazaars while still respecting *Sunka* toll gates),
     - **Matanga Hill Viewpoint** where climbing to the summit unlocks a live survey of nearby district prices and architectural overlays!

---

## 4. Showing the Greatness of Vijayanagara to the World

To turn the game into an interactive museum of 15th/16th-century Indian urban planning & architecture (not just a trading ledger):

1. **In-World Architectural & Engineering Plaques (Implemented in Prototype Now!):**
   - Every major monument, gateway, and hydraulic structure (`Virupaksha Gopuram`, `Vitthala Stone Chariot`, `Lotus Mahal`, `Elephant Stables`, `Mahanavami Dibba`, `Stepped Tank`, `Stone Aqueduct`, `Nine-Domed Mosque`, `Moorish Watchtower`, `Zigzag Gateways`) is directly inspectable in-world with a **Vijayanagara Wonders & City Planning Codex** explaining its architectural fusion, hydraulic/defensive brilliance, and civic purpose.
2. **Museum Overlay Toggles (Planned for Full Valley):**
   - On the **Museum Table Map (`M`)**, let players toggle visual layers inspired by the Kamalapura ASI exhibits:
     - **Waterworks Layer:** highlights the Tungabhadra, irrigation canals, aqueducts, stepped tanks, and baths in glowing sapphire.
     - **Fortification Layer:** traces the concentric boulder-dyke walls and zigzag gateways.
     - **Trade & Culture Layer:** draws pulsing arcs showing where goods & architectural styles entered Pampapura (Malabar, Goa, Hormuz, Malacca, Venice, Coromandel, Golconda, Kalinga).
3. **Photo / Postcard Mode:**
   - One tap hides the HUD and frames a clean diorama postcard of any monument with its historical caption — effortless to share on X/Instagram like `tibo.dog`.

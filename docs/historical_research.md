# Hampi Trader: Historical & Economic Reference

Game bible for gameplay programming and 3D modelling. Setting: Pampapura (Vijayanagara / Hampi), c. 1507–1529, with epilogues to 1565 and after. Spatial basis: [museum_exhibit_notes.md](museum_exhibit_notes.md).

**Confidence tags**

| Tag | Meaning |
|---|---|
| **[H]** | Well attested historically |
| **[A]** | Approximate, debated, or recalled without a fresh source check. Verify before showing as fact in-game |
| **[G]** | Game invention or balance value. Change freely |

All prices, thresholds, interest rates, NPC names (except where noted) and dialogue are **[G]**.

---

## 0. Five things to get right (read first)

1. **The Ashtadiggajas were eight poets, not a political council.** Ending 4 uses a game-invented "Council of Eight" that borrows their name. See §6.
2. **The move to Chandragiri happens decades after Krishnadevaraya.** The city falls in 1565. Ending 2 therefore judges the player in 1529 and plays out in a time-skip.
3. **Pompeii was unexcavated in the 1500s, and Vesuvius has no major recorded eruption between 79 and 1631 that fits our window.** Ending 3 delivers the volcano fate anyway and jokes about the record.
4. **Coin ratios are not settled.** Keep them in a config file.
5. **No New World goods in the bazaar:** no chillies, tomatoes, potatoes, tobacco, cashew. Food heat comes from black pepper.

---

## 1. Timeline & Career Pacing

### 1.1 Historical spine

| Year | Event | Tag | Game use |
|---|---|---|---|
| 1485–1491 | Saluva Narasimha takes the throne; his power base included Chandragiri | H | Backstory; Chandragiri is "where the last dynasty came from" |
| 1491–1503 | General Narasa Nayaka (Tuluva) rules as regent for the Saluva king | H | The world the player grows up in |
| 1503–1509 | Vira Narasimha succeeds; takes the crown c. 1505, starting the Tuluva dynasty | H/A | **Act I:** unrest, rebel chiefs, nervous credit |
| 1509 | Krishnadevaraya is crowned; adds to Virupaksha (inner gopura and hall, c. 1509–10) | H | Coronation festival, demand boom |
| 1510 | Portuguese under Albuquerque take Goa from Bijapur | H | Horse route opens |
| 1512–1514 | Udayagiri campaign against the Gajapatis; Krishna Temple consecrated 1513, housing a Balakrishna image brought from Udayagiri | H | Krishna Bazaar district unlocks |
| 1515 | Kondavidu falls; Portuguese take Hormuz | H | East-coast goods; Persian broker's prices shift |
| c. 1515–1521 | Krishnadevaraya's *Amuktamalyada* advises kings to improve harbours and court foreign horse and elephant merchants | H/A | Royal policy flavour text |
| 1518–1519 | Peace with the Gajapatis, sealed by marriage | A | Truce event |
| 1520 | Battle of Raichur against Bijapur. Domingo Paes visits about this time | H | **Act III** war economy |
| 1528 | Great Narasimha monolith carved | A | Skyline asset appears |
| 1529 | Krishnadevaraya dies | H | **Judgement day** |
| 1529–1542 | Achyuta Deva Raya; court factions; Achyutaraya Temple (1534); Fernao Nuniz writes c. 1535–37 | H | Decline begins |
| 1542–1565 | Aliya Rama Raya holds real power behind Sadashiva Raya; plays the sultanates against each other | H | Epilogue narration |
| 23 Jan 1565 | Battle of Talikota; Rama Raya killed; the capital is sacked | H | Epilogue cinematic |
| 1565 onward | Tirumala withdraws to Penukonda with treasure (Aravidu dynasty) | H | The first southward move |
| 1567 | Venetian traveller Cesare Federici finds the city's houses standing largely empty | A | Ruin-state vignette |
| c. 1590s | Court seated at Chandragiri under Venkata II (r. 1586–1614) | A | **Ending 2** destination |

### 1.2 Prototype career structure [G]

**4 acts × 12 turns = 48 turns.** One turn is one month of a representative year, with a time-skip card between acts. Each act gets one monsoon and one Mahanavami.

| Act | Year | Player status | New systems | Districts opened |
|---|---|---|---|---|
| I. *The Uncertain Throne* | 1508 | Pedlar with 10 Varaha | Buy, sell, haggle, spoilage | Hampi Bazaar, Ferry/Toll |
| II. *The Coronation Boom* | 1513 (opens with a 1509 flashback) | Licensed trader | Credit, hundi, guild rank | Krishna, Soolai, Pan Supari |
| III. *The Golden Age* | 1520 | Merchant house | Caravans, warehouses, royal supply, war shocks | Vitthala, Royal Centre |
| IV. *The Last Years of the Raya* | 1528 | Magnate | Patronage, court favour, Italian partnership | All; Kamalapura road |
| Judgement | 1529 | | Ending resolution (§6) | |

**Smallest playable slice:** Act I plus a stubbed judgement screen that can force any of the four endings.

**Season calendar (every act)** [A for timing, G for effects]

| Turns | Season | Effect |
|---|---|---|
| Jan–Mar | Sailing season on both coasts | Imports plentiful and cheaper; best time to buy foreign goods |
| Apr–May | Dry heat | Perishables spoil 1.5× |
| Jun–Aug | Southwest monsoon; west-coast ports effectively shut | Import supply −50%, prices +25–60%; ferry may close |
| Sep–Oct | **Mahanavami** (nine nights plus the parade) | Demand ×1.5–2 for horses, velvet, betel, pearls, rice; tolls busier; royal buyer active |
| Nov–Dec | Harvest | Rice and cotton cheap; debts fall due |

### 1.3 Assets that change by act (for modellers)

| Asset | Act I (1508) | Act II (1513) | Act III (1520) | Act IV (1528) |
|---|---|---|---|---|
| Virupaksha inner gopura / hall | Old form | New | Present | Present |
| Krishna Temple + bazaar | Empty ground, scaffolds | Newly opened | Busy | Busy |
| Narasimha monolith | Absent | Absent | Absent | New |
| Achyutaraya Temple | Absent (1534) | Absent | Absent | Surveyors' stakes only; show built in epilogues |

---

## 2. Commercial & Cultural Network

### 2.1 Trade partners and routes

| Partner / region | Route into Pampapura | Brings | Takes | Political note |
|---|---|---|---|---|
| **Portuguese Goa** | Sea to Goa, then pack caravan up the Ghats | Arabian and Persian horses, firearms, copper, velvet | Rice, iron, cloth | Wants exclusive horse deals (from 1510) |
| **Bhatkal, Honnavar** | Kanara coast, pack bullocks | Horses, coral, mercury, vermilion | Rice, sugar, iron | Vijayanagara-linked ports; squeezed by Portuguese permits |
| **Cannanore & Malabar** | South-west overland | Black pepper, cardamom, ginger, cinnamon (much from Ceylon) | Rice, cloth | Portuguese fort at Cannanore from 1505 |
| **Hormuz & Persia** | Sea to Goa/Bhatkal | Warhorses, pearls, rosewater, saffron, carpets | Cloth, spices, gems, gold | Hormuz under Portugal from 1515 |
| **Venice & Italy** | Via Red Sea or Gulf; after 1498 also the Portuguese Cape route | Coral, glass, brocade, silver | Pepper, gems, fine cotton | Few Italians in person; they are travellers and agents |
| **Ming China** | Relayed via Malacca and the Coromandel or Malabar ports | Blue-and-white porcelain, silk | Pepper, cotton | Goods arrive through middlemen |
| **Pegu & Malacca** | East coast | Rubies (Pegu), musk, camphor, aromatics | Coromandel cloth | Malacca Portuguese from 1511 |
| **Coromandel: Pulicat, Masulipatnam** | East-coast caravan | Calicoes, painted chintz, indigo | Spices, metals | Masulipatnam grows larger later in the century |
| **Ceylon** | Sea and south road | Elephants, pearls, cinnamon, gems | Rice, cloth | Pearl fishery in the Gulf of Mannar |
| **Vajrakarur & Krishna-valley diggings (Kollur)** | Inland road | Diamonds | Gold, food for miners | Kollur's fame is mostly later [A] |
| **Deccan Sultanates** (Bijapur, Bidar, Golconda from 1518, Ahmadnagar, Berar) | Northern road via Anegundi crossing | Horses, saltpetre, craftsmen, Persian luxuries | Rice, cloth, gems | Trade and war alternate; goods can be seized |

**Gem note:** diamonds are local to the region. Rubies mainly come from Pegu and Ceylon. Emeralds are rare long-distance imports.

**Travellers to quote or echo:** Niccolò de' Conti (Venetian, c. 1420), Abdur Razzaq (Persian, 1443), Ludovico di Varthema (Bolognese, c. 1504–05), Duarte Barbosa (c. 1510s), Domingo Paes (c. 1520), Fernao Nuniz (c. 1535–37), Cesare Federici (1567). [H/A]

### 2.2 Architectural syncretism (modeller style kit)

In-game framing: "The Raya marched out with an army and came home with ideas." Historically the mixing also came through migrant craftsmen, earlier dynasties and court fashion, so avoid saying any one campaign "imported" a style.

| Style source | What to model | Where |
|---|---|---|
| **Dravidian / Raya gopuram** | Very tall tapering brick-and-stucco tiers over a stone base, barrel-vault crown, golden-ochre | Virupaksha, Vitthala, Krishna Temple. Krishnadevaraya's name is attached to towers across the south [H] |
| **Chola / Tamil** | Enclosure walls, pillared halls, separate goddess shrine, temple tanks | Vitthala, Pattabhirama |
| **Chalukya / Hoysala inheritance** | Dark-schist carving, stepped tank geometry, lathe-turned-look pillars | Stepped Tank, Hazara Rama reliefs [A] |
| **Kalinga / Gajapati** | The captured Balakrishna shrine story; war-trophy reliefs, banners | Krishna Temple. Keep the influence narrative, not structural [A] |
| **Vijayanagara composite** | Pillars with rearing *yali* or horse-and-rider brackets; monoliths; stone chariot | Vitthala and bazaar colonnades |
| **Deccan Indo-Islamic** | Cusped arches, domes, lime plaster stucco, vaulted interiors | Lotus Mahal, Elephant Stables, Queen's Bath, Nine-Domed Mosque, watchtowers |

**Cosmopolitan bazaar ambience:** signboard and bark layers in Kannada and Telugu, temple chant in Sanskrit, Tamil cloth sellers, Persian and Arabic among horse dealers, Portuguese factors, the odd Venetian-inflected Italian oath. The mosque and Muslim quarter stand openly inside the city, and the court employed Muslim soldiers. [H]

---

## 3. Money, Institutions & Market Mechanics

### 3.1 Currency

| Coin | Metal | Game value [G] | In Jital | Use |
|---|---|---|---|---|
| **Varaha** (Hon, Gadyana, "Pagoda"), about 3.4 g [H] | Gold | 1 V | 180 | Horses, gems, loans |
| **Pratapa** | Gold | ½ V | 90 | Wholesale |
| **Hana** (Fanam) | Gold | 1/10 V | 18 | Everyday trade |
| **Tara** | Silver | 1/60 V | 3 | Small goods |
| **Jital / Kasu** | Copper | 1/180 V | 1 | Food, ferry fare |

- Store all money as **integer Jital**.
- Historical caveat [A]: Abdur Razzaq's 1443 list implies 20 fanams to the varaha, and other summaries give 10. We use 10.
- UI shorthand: `12V 4H`.

### 3.2 Institutions

| Institution | Historical footing | Mechanic [G] |
|---|---|---|
| **Hundi** (bill of exchange) | Old Indian instrument; specific Vijayanagara use is thinly documented [A] | Carry value between districts or ports without coin theft risk. Fee 2%. A dishonoured hundi costs heavy Maryada |
| **Ayyavole 500** | Great southern merchant guild; Manigramam and Nanadesis associated with it. Peak influence was earlier (c. 9th–14th c.) [H/A] | Present as a venerable guild still honoured. Ranks: Stranger → Associate → *Setti* → Guild Elder. Gives credit, escorts, warehouse space |
| **Komati and Chetti brokers** | Prominent Telugu and Tamil trading communities [H] | Brokers take 3–8% and reveal prices in other districts |
| **Pattanaswami** (town market master) | Attested Kannada-country merchant title [A] | Issues stall licences, checks weights, judges disputes, can blacklist |
| **Sunka** (tolls and customs) | Tolls were collected on goods, and collection was farmed out; Nuniz describes a city gate leased for a large annual sum [H/A] | 3–8% of cargo value at Talarigatta and Bhima's Gate. The toll farmer's rate varies by turn and can be haggled |
| **Royal preemption** | The court bought war horses aggressively; large diamonds were reserved for the king (Nuniz) [H/A] | The Raya's stables get first offer at a fixed price. Selling around them raises Heat |
| **Horse insurance anecdote** | Nuniz says an earlier Raya paid even for horses that died at sea if the tail was shown [A] | Rare Act I perk or comic quest "The Tail Claim" |

### 3.3 Player stats

| Stat | Range | Raised by | Lowered by |
|---|---|---|---|
| **Net worth** (cash + goods at market + receivables − debts) | Varaha | Trade | Spoilage, tolls, seizure |
| **Maryada** (honour, which is credit) | 0–100, start 40 | Repaying early, fair weights, gifts | Late payment (−10), default (−30), cheating (−20) |
| **Seva** (civic patronage) | 0–100 | Funding tanks, feeding halls, temple lamps, mandapa pillars | — |
| **Raya's Favour** | 0–100 | Honest royal supply, war loans, court quests | Dodging preemption, scandal |
| **Heat** (suspicion) | 0–100 | Smuggling, toll evasion, false coin | Time, restitution |
| **Messer's Trust** | 0–100 | Italian partner quests | Broken contracts |

**Credit rule:** `loan_limit_V = Maryada × guild_rank_multiplier` (1, 3, 10, 30). Interest per turn: `max(1%, 6% − Maryada/20)`. Loans have a due turn, usually after harvest or Mahanavami.

### 3.4 The failure ladder

1. **Late:** creditor visits; Maryada −10; rate rises.
2. **Illiquid:** goods exist but no coin. Offer fire sale at 60%, pledge stock, or roll over.
3. **Default:** Maryada −30; warehouse seized.
4. **Guild blacklist:** no credit, no brokers, worse prices.
5. **Desperation menu:** night ferry smuggling, clipped or debased coin, sneaking past the sunka post. High payout, high Heat.
6. **Caught:** Ending 1.

Always show one honest recovery path (porter work, consignment from a kind NPC) before the desperation menu, so the fall is a choice. Banishment as the sentence is **[G]**.

### 3.5 Commodity table [G prices, H/A origins]

Price is per **game lot**. Volatility is the typical ± swing per turn. Spoilage is loss per turn unwarehoused.

| # | Good (lot) | Base price | Vol. | Spoil | Origin | Main buyers | Teaches | Unlock |
|---|---|---|---|---|---|---|---|---|
| 1 | Rice (cartload) | 8H | 8% | 3% | Canal farms | Everyone, army, festival kitchens | **Seasonal storage** and carry cost | I |
| 2 | Betel leaf & areca (basket) | 5H | 20% | 25% | Local gardens, west coast | Pan Supari nobles, weddings | **Inventory risk**, turnover beats margin | I |
| 3 | Black pepper (sack) | 3V | 18% | 1% | Malabar | Venetian agent, Hormuz, court kitchens | **Spatial arbitrage** | I |
| 4 | Cardamom & cinnamon (bale) | 4V | 18% | 2% | Western Ghats, Ceylon | Temples, perfumers, foreigners | **Comparative advantage**: buy what a region does best | II |
| 5 | Cotton calico & chintz (bolt bundle) | 2V | 10% | 1% | Coromandel, local weavers | Hormuz, Pegu, townsfolk | **Value added** (white cloth → dyed cloth) | I |
| 6 | Indigo cakes (chest) | 5V | 22% | 1% | Coromandel, Deccan | Dyers, exporters | **Leverage**: advance to growers, deliver later | II |
| 7 | Copper (bar load) | 6V | 12% | 0% | Imported via Goa, Bhatkal | Coppersmiths, mint, temples | **Derived demand** and money supply | II |
| 8 | Red coral (casket) | 12V | 20% | 0% | Mediterranean via Italy/Gulf | Jewellers, nobles | **Terms of trade**: cheap there, dear here | II |
| 9 | Porcelain & China silk (crate) | 15V | 25% | 5% breakage | China via Malacca | Palace, Soolai salons | **Asymmetric information** (spotting copies) and transport risk | III |
| 10 | Saffron & rosewater (chest) | 10V | 20% | 4% | Persia | Temples, palace, perfumers | **Adulteration**: the market for lemons; reputation | II |
| 11 | Crimson velvet (roll) | 18V | 25% | 2% (monsoon 8%) | Italy/Mecca trade via west ports | Nobles at Mahanavami | **Status demand** and timing | III |
| 12 | Pearls (string lot) | 25V | 22% | 0% | Gulf, Ceylon | Court, brides, Italians | **Price discovery**: no posted price, haggle and compare | III |
| 13 | Diamonds (parcel) | 60V | 35% | 0% | Vajrakarur, Krishna valley | Jewellers, Raya, Venetians | **Liquidity vs solvency**: rich on paper, slow to sell | III |
| 14 | Warhorse (1 animal) | 40V | 30% | 5% death risk; fodder 2H/turn | Arabia, Persia via Goa/Bhatkal | Raya's stables first, nayakas, (illegally) sultanates | **Monopoly rent, preemption**, leverage risk | III |

### 3.6 Price engine [G]

```
price = base × district_mult × season_mult × event_mult × (1 + noise(±vol))
sell  = price × (1 − spread)        // spread 12%, reduced by guild rank
```

**District multipliers** (below 1 = buy here, above 1 = sell here):

| Good | Hampi | Krishna/Farms | Soolai | Ferry | Vitthala | Pan Supari/Moorish | Royal |
|---|---|---|---|---|---|---|---|
| Rice | 1.0 | 0.75 | 1.1 | 1.0 | 1.1 | 1.1 | 1.3 |
| Betel | 1.0 | 0.8 | 1.3 | 1.0 | 1.0 | 1.35 | 1.3 |
| Pepper/spices | 1.0 | 1.1 | 1.1 | 0.85 | 1.25 | 0.9 | 1.2 |
| Cloth/indigo | 1.1 | 1.0 | 1.15 | 0.85 | 1.2 | 0.8 | 1.1 |
| Copper | 1.1 | 1.2 | 1.0 | 0.85 | 0.9 | 1.0 | 1.15 |
| Foreign luxuries | 1.0 | 0.95 | 1.3 | 0.9 | 0.85 | 1.0 | 1.35 |
| Gems/pearls | 1.0 | 0.95 | 1.2 | 1.1 | 0.85 | 1.05 | 1.3 |
| Horses | — | — | — | 1.1 | 0.85 | 1.0 | 1.25 (capped, first refusal) |

**Events:** coronation (1509), Portuguese horse embargo, pirate loss, monsoon failure, Raichur mobilisation (horses, rice, iron up), victory parade (luxuries up), truce (Deccan goods down), rumour (false price tip from a low-trust broker).

**Information asymmetry:** the player sees live prices only for the current district. Other prices are stamped "as of turn N" or bought from brokers.

---

## 4. Spatial Blueprint

Diorama coordinates are schematic: `x` 0→100 west→east, `z` 0→100 south→north. They preserve the exhibit's relative layout and are not surveyed positions. `#n` is the landmark number on the ASI valley model. District boundaries and placements are **[G]**.

```
 N            Anjanadri #52            Anegundi #53
  ~~~~~~~~~~~~~~~~~~~~~~ TUNGABHADRA ~~~~~~~~~~~~~~~~~~~~~~
          (river bend)        (4) FERRY       (5) VITTHALA
 (1) VIRUPAKSHA ══ Hampi Bazaar ══ Nandi    \      |
      |  Hemakuta          (3) SOOLAI / MATANGA   TALARIGATTA
      |                          \              /
 (2) KRISHNA + CANAL FARMS ═════ (6) PAN SUPARI + MOORISH ── Bhima's Gate
                                      |
                                 (7) ROYAL CENTRE ── Domed Gate
                                      |
 S                          Kamalapura Gate ══► road to Chandragiri
```

### 4.1 Districts

| # | District | Centre (x,z) | Key models (exhibit #, position) | Gameplay role | Colour & sound cue |
|---|---|---|---|---|---|
| 1 | **Virupaksha & Hampi Bazaar** (W) | 20,68 | Virupaksha #1 (10,68), Manmatha tank #2 (10,73), Hampi Bazaar #3 (14–34,68), Nandi #4 (35,66), Hemakuta #5 (13,61), Ganeshas #6–7 | Tutorial, staples, guild hall | Ochre tower, white colonnade; bells |
| 2 | **Krishna Bazaar & Canal Farms** (SW-C) | 16,44 | Krishna Temple #8 (16,50), Krishna Bazaar + pushkarani #9 (22,50), Narasimha #11, Badavilinga #10, Kadirampura #49 (6,32) | Rice, betel, warehousing, farmer advances | Green paddy, blue canals; water, bullocks |
| 3 | **Soolai Bazaar & Matanga Valley** (C) | 40,66 | Matanga #14 (39,58), Achyutaraya #15 (41,66; see §1.3), Soolai Bazaar #16 (41,70–78) | Luxury salons, perfume, flowers, music, rumours and court gossip | Lamp amber, jasmine white; veena, drums |
| 4 | **Ferry & Talarigatta Toll** (N) | 54,76 | Ancient Bridge #19 (54,86), Kodanda Rama #17 (36,80), Talarigatta #24 (56,70), zigzag granite wall | Sunka checks, caravans, smuggling at night | Grey granite, brown river; coracles |
| 5 | **Vitthala Bazaar & Gem/Horse Exchange** (NE) | 72,82 | Vitthala #21 (64,82), Vitthala Bazaar #22 (68–84,82), Purandara Mandapa #20, Brahma Vitthala #23 | Wholesale horses, gems, foreigners | Warm stone avenue; hooves, many languages |
| 6 | **Pan Supari Bazaar & Moorish Quarter** (S-C) | 66,40 | Pan Supari #23 on the Royal model (58–64,36), Nine-Domed Mosque (72,40), watchtower (75,39) | Spices, cloth, Persian brokers, credit | Cream domes, terracotta; call to prayer |
| 7 | **Royal Centre** (SE) | 66,28 | Mahanavami Dibba #35 (64,28), Stepped Tank #36 + aqueduct (62,25), Audience Hall #38 (60,29), Hazara Rama #40 (57,32), Lotus Mahal #45 (71,31), Elephant Stables #47 (76,32), Queen's Bath #34 (66,20), Octagonal Bath #33 | Royal sales, festival, patronage, Endings 4 | Lime cream, dark schist; kettle drums, elephants |
| Exit | **Kamalapura Southern Gate** | 58,8 | Kamalapura village #30, tank #50 (50,8), Pattabhirama #28 (70,12) | Caravans out, banishment and migration scenes | Dusty road, terracotta roofs |

Eastern gates: Bhima's #26 (80,52) and Domed Gate #27 (82,26).

**Travel cost** (action points, 8 per turn [G]): 1↔2 = 1, 1↔3 = 1, 2↔6 = 2, 3↔4 = 1, 3↔6 = 2, 4↔5 = 1, 4↔6 = 2, 6↔7 = 1, 7↔Gate = 1. The Talarigatta gate applies sunka on cargo entering the city from districts 4 and 5.

**Modeller palette [G, matched to exhibit notes]:** boulders `#B5683C` `#8C5A3C`; valley green `#4FA893`; canal `#24587A`; river sand `#C9BBA0`; wall granite `#B8B6AE`; gopuram ochre `#D9A441`; lime plaster `#EFE3C8`; schist `#3F474A`; roof terracotta `#B4513A`.

**Set dressing:** boulder stacks as the main silhouette; walls that climb straight over ridges; zigzag gateways with guard platforms; long pillared stall rows; stepped tanks fed by stone aqueducts.

### 4.2 NPCs

All fictional except Peddana.

| NPC | District | Role & hook | Sample lines |
|---|---|---|---|
| **Gauramma Settiti**, Kannada guild elder | Hampi Bazaar | Mentor, first loan, guild ranks | "Coin you can borrow. Maryada you must grow, like areca, slowly."<br>"Pay me before Mahanavami and I will forget you were ever poor." |
| **Duarte Vaz**, Portuguese horse factor from Goa | Vitthala Bazaar | Horse contracts, embargo events | "Eighteen horses left Hormuz. Fifteen arrived. Shall we discuss the three, or the price of the fifteen?"<br>"Sell to Bijapur, *amigo*, and I never knew your face." |
| **Messer Marco Aniello Ferraro**, Neapolitan merchant (inspired by travellers like Varthema) | Soolai → Vitthala | Buys pepper and gems; Ending 3 patron | "In Venice they weigh your pepper. In Napoli we first ask your name, *then* we cheat you."<br>"Come see my mountain. She has been asleep for years. Very restful neighbour." |
| **Khwaja Mir Hasan**, Hormuz broker | Moorish Quarter | Hundi, price news, insurance | "A paper from me is gold in Hormuz. A paper from a stranger is paper."<br>"I know today's price at Bhatkal. What is it worth to you to know it too?" |
| **Nagappa the Assayer** of Vajrakarur | Vitthala gem row | Grades stones, spots fakes | "Breathe on it. Glass keeps your breath; a diamond gives it back."<br>"Very fine. Very large. So large it is now the Raya's." |
| **Pattanaswami Timmanna**, market master and customs chief | Talarigatta / Hampi | Tolls, licences, justice | "Open the sack. No, the *other* sack."<br>"The wall has one gate for honest men and no gate for the rest. Which did you use?" |
| **Bibi Zaynab**, textile and spice broker | Pan Supari / Moorish | Cloth arbitrage, forward advances | "White cloth is a price. Dyed cloth is a conversation."<br>"Never put the whole monsoon in one boat." |
| **Allasani Peddana**, court poet of the Ashtadiggaja circle [H person, G lines] | Royal Centre | Patronage quests, gate to Ending 4 | "A king remembers who paid for the tank long after he forgets who sold the horse."<br>"Your accounts are tidy. Has your life any metre?" |

---

## 5. Economy Balance Targets [G]

| Checkpoint | Typical net worth | Strong play |
|---|---|---|
| End Act I | 60 V | 120 V |
| End Act II | 300 V | 700 V |
| End Act III | 1,200 V | 3,000 V |
| End Act IV | 3,000 V | 8,000 V |

Between acts, apply a short passive summary ("your stall earned…") rather than simulating skipped years. Tune after playtesting.

---

## 6. The Four Endings

### 6.1 Resolution order [G]

```
On caught-while-illegal (any turn, Heat check) or unpayable debt after blacklist:
    → ENDING 1
At 1529 judgement:
    if netWorth ≥ 5000 and Maryada ≥ 80 and Seva ≥ 70 and Favour ≥ 70 and Heat < 20:
        → offer ENDING 4   (if Ferraro's offer is also open, player chooses)
    if netWorth ≥ 2000 and MesserTrust ≥ 70 and player accepts the voyage:
        → ENDING 3
    else:
        → ENDING 2
```

A wealthy player who qualifies for neither, or who declines the voyage, gets Ending 2 with a richer variant (cart train instead of one bundle). Show the Ending 4 requirements in-game through Peddana so players can aim for them.

### Ending 1: *Beyond the Granite Walls*
- **Trigger:** bankruptcy leads to smuggling, debased coin or toll evasion, and you are caught.
- **Scene:** Pattanaswami reads the charge; guild elder turns their lamp down; guards walk you through the zigzag gate. The camera stays inside as the gate closes.
- **Card:** "Your name was struck from the guild rolls. Beyond the Tungabhadra, no one would take your word, or your coin."
- **Lesson:** leverage without liquidity; reputation is collateral.

### Ending 2: *The Road South*
- **Trigger:** not enough wealth or standing when the Raya dies.
- **Scene:** 1529 mourning → card montage (factions, 1565 Talikota, the city burning at a distance) → Penukonda → carts to Chandragiri.
- **Age handling:** an elderly player character, or their grandchild carrying the same scales. A grandchild fits best, since the court's seat at Chandragiri is decades later [A].
- **Card:** "The stalls you never bought now stand empty. The scales came with us."
- **Lesson:** concentration risk. All your capital was in one city.
- **Tone:** dignified hardship. Show the war scene at a distance.

### Ending 3: *The Mountain Across the Sea*
- **Trigger:** great success plus Ferraro's trust; accept the invitation.
- **Route:** Goa (departing on the winter sailing season) → around the Cape in a Portuguese ship → Lisbon → Naples. Allow about a year.
- **Arrival:** the Bay of Naples, lemon terraces, Vesuvius. Ferraro leads you to a vineyard hill the locals call **La Civita**, where farmers keep turning up painted plaster. "Some scholar says a city is under my vines. Scholars say many things."
- **History** [H/A]: Vesuvius buried Pompeii in **79 AD**. In the 1500s the site was still buried; Domenico Fontana's canal cut through it in the 1590s without a proper excavation, which began in 1748. The next famous great eruption was 1631.
- **The fate:** you climb to admire the view and buy a fine antique lamp. The ground coughs. Vesuvius erupts. Ash takes you, the lamp and an excellent letter of credit. Play it as a swift fade to grey with no gore.
- **Card:** "Chroniclers record no eruption of Vesuvius that year. The chroniclers were not standing where you were."
- **Post-credits:** 1748, an excavator brushes ash from a gold Varaha. "Strange. This is not Roman."
- **Optional codex fact:** a real eruption did surprise Naples in this era: Monte Nuovo rose in the nearby Campi Flegrei in **September 1538**. [H]
- **Lesson:** diversification does not remove every tail risk.

### Ending 4: *The Eighth Elephant*
- **Trigger:** peak wealth, patronage, honour and royal favour.
- **Scene:** Mahanavami procession → Peddana recites verses naming you → the *Bhuvana Vijayam* court → you take the eighth seat beside the Raya.
- **Name:** *Ashta-diggaja* means the eight elephants that hold up the directions.
- **History** [H]: the Ashtadiggajas were eight **Telugu poets** of Krishnadevaraya's court. Traditional lists include Peddana, Nandi Thimmana, Dhurjati and Tenali Ramakrishna, though membership is debated. Chief statecraft lay with ministers such as **Timmarusu**. *Bhuvana Vijayam* is remembered as the literary assembly hall; its exact spot is uncertain [A], so we stage it at the King's Audience Hall.
- **Game version** [G]: an inner **Council of Eight** (the Raya's eight pillars: treasury, army, justice, water, temples, envoys, letters, and **you, commerce**).
- **Card:** "Poets hold up seven corners of the world. The Raya has decided the eighth needs someone who can count."
- **Lesson:** wealth turned into public goods and trust becomes influence.

---

## 7. Implementation Checklist

- **Data files:** `goods` (§3.5), `district_multipliers` (§3.6), `coins` (§3.1), `events` and `calendar` (§1.2), `npcs` (§4.2), `ending_rules` (§6.1).
- **Save state:** turn, act, location, money (Jital), inventory with lot age, debts with due turn, the six stats in §3.3, guild rank, flags.
- **Model priority:** boulders and wall kit → Hampi Bazaar + Virupaksha → Talarigatta gate → Vitthala → Royal Centre → volcano and ship vignette.
- **Cultural care:** Virupaksha remains a living temple, so keep shrine interiors non-interactive. Avoid framing Talikota or any community as heroes against villains.

## 8. Sources & Verification Status

Web checks were search-result summaries, not full readings of the works. Items marked [A] should be checked against a scholarly source before appearing as fact.

- [Vijayanagara coinage](https://en.wikipedia.org/wiki/Vijayanagara_coinage)
- [Trade guilds of South India](https://en.wikipedia.org/wiki/Trade_Guilds_of_South_India) and [Five Hundred Lords of Ayyavole](https://en.wikipedia.org/wiki/Five_Hundred_Lords_of_Ayyavole)
- [Sewell, *A Forgotten Empire*, with Paes and Nuniz in translation (Project Gutenberg)](https://www.gutenberg.org/cache/epub/3310/pg3310-images.html)
- [Battle of Talikota](https://www.Wikipedia.org/wiki/Battle_of_Talikot)
- [Krishna Temple, Hampi](https://www.incredibleindia.gov.in/en/karnataka/hampi/krishna-temple)
- [Monte Nuovo, 1538](https://en.wikipedia.org/wiki/Monte_Nuovo)
- [Rediscovery of Pompeii](https://smarthistory.org/the-rediscovery-of-pompeii-and-the-other-cities-of-vesuvius)
- Recommended for deeper checks: Burton Stein, *Vijayanagara* (New Cambridge History of India, 1989); Desikachari, *South Indian Coins*.

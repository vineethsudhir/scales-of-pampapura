import { DEEDS, GOALS } from '../sim/data.ts';
import type { DeedDef, DeedId, DistrictId, DistrictLock, Feature, GoodId } from '../sim/data.ts';
import { nextGoal } from '../sim/engine.ts';
import type { Ending, Goal, InsightId, SimState } from '../sim/engine.ts';

export const ERA_INFO: Record<number, { name: string; years: string }> = {
  1: { name: 'Before the Crown', years: '1505–1509' },
  2: { name: 'Krishnadevaraya’s Golden Age', years: '1509–1529' },
  3: { name: 'The Long Dusk', years: '1530–1565' },
};

export const WATCH_LABELS = ['Night', 'Dusk', 'Afternoon', 'Noon', 'Dawn'] as const;

export const GOOD_INFO: Record<GoodId, { name: string; note: string }> = {
  betel: { name: 'Betel & Areca', note: 'Wilts fast: sell within a day.' },
  pepper: { name: 'Black Pepper', note: 'Keeps well. Cheap in Hampi, dearer down the road.' },
  textile: { name: 'Calico & Chintz', note: 'Bulky. Cheapest from Krishna’s looms.' },
  porcelain: { name: 'Ming Porcelain', note: 'Sold only in Vitthala. Nobles love it.' },
  gem: { name: 'Vajrakarur Gems', note: 'Weighs nothing. Needs 20 Maryada.' },
  horse: { name: 'Arabian Warhorse', note: 'Sold only in Vitthala. Eats 10p a day. Needs 30 Maryada and a cart.' },
};

export const DISTRICT_INFO: Record<DistrictId, { name: string; barks: readonly string[] }> = {
  hampi_bazaar: {
    name: 'Hampi Bazaar',
    barks: [
      '“Hosa akki, fresh rice! Straight from the Krishna canals!”',
      '“The Portuguese hold Goa now—watch the price of Arabian horses.”',
      '“Mind your purse, brother—a shaved coin rang like tin at noon.”',
      '“Virupaksha’s new tower gleams like gold in the dawn.”',
    ],
  },
  krishna_bazaar: {
    name: 'Krishna Bazaar',
    barks: [
      '“Open the sluice before noon or the betel wilts in the heat!”',
      '“Fresh calico bolts from Coromandel—dyed cloth fetches twice as much!”',
      '“Betel baskets leaving at dawn for the Royal Centre!”',
      '“A canal is worth more than gold when the rains come late.”',
    ],
  },
  pan_supari: {
    name: 'Pan Supari & Royal Centre',
    barks: [
      '“Make way for the Raya’s stables! Mahanavami approaches!”',
      '“The aqueduct feeds the Stepped Tank clear from the river.”',
      '“Peddana recites tonight—only merchants of spotless name may attend.”',
      '“Nobles pay a third over market for fresh betel and Ming ware!”',
    ],
  },
  moorish_quarter: {
    name: 'Moorish Quarter',
    barks: [
      '“North through Bhima’s Toll Gate lie the foreign factors in Vitthala!”',
      '“Every soldier here wants Ming ware and fine Arabian remounts from beyond the gate.”',
      '“Keep coin in your purse before marching north to Bhima’s Sunka chest.”',
      '“Local calico sells fair here, but real fortune crosses the toll wall.”',
    ],
  },
  vitthala_bazaar: {
    name: 'Vitthala Bazaar',
    barks: [
      '“Eighteen horses sailed from Hormuz; fifteen reached Goa!”',
      '“Blue-and-white Ming porcelain off the Malacca junk—only sold here!”',
      '“The Venetian pays dear for Malabar pepper, Coromandel cloth, and gems!”',
      '“Khwaja Behruz’s hundi is gold in Hormuz—and Sunka guards watch both gates!”',
    ],
  },
  soolai_bazaar: {
    name: 'Soolai Bazaar',
    barks: [
      '“Jasmine garlands and veena strings for the evening salons!”',
      '“Breathe on the stone—glass holds your breath, diamond gives it back.”',
      '“Hush—rumours from Raichur are moving horse prices already.”',
      '“The Italian merchant asked after every gem broker on the row.”',
    ],
  },
};

export const EVENT_TEXT: Record<string, { title: string; rumour: string; happened: string; falseNote: string }> = {
  monsoon_flood: {
    title: 'Monsoon Floods on the Ghats',
    rumour: 'Caravan scouts whisper of heavy clouds over the Ghats—betel prices could surge tomorrow.',
    happened: 'The Ghats flooded overnight! Perishable betel leaf has spiked across every bazaar.',
    falseNote: 'The storm broke west of the ridge. Betel carts rolled in dry—speculators got burned.',
  },
  malabar_convoy: {
    title: 'Malabar Pepper Convoy',
    rumour: 'Word at the ferry says a hundred bullocks of Malabar pepper are climbing the western road.',
    happened: 'A massive Malabar convoy unloaded! Black pepper is dirt cheap in Hampi and Soolai.',
    falseNote: 'The Malabar convoy was delayed by coastal customs. No cheap pepper today.',
  },
  portuguese_galleon: {
    title: 'Portuguese Galleon at Bhatkal',
    rumour: 'Sailors claim a Portuguese horse ship from Hormuz just anchored off Bhatkal.',
    happened: 'Fresh Arabian warhorses reached Vitthala and the Moorish Quarter—horse prices dipped sharply!',
    falseNote: 'The ship carried copper and ballast, not horses. The rumour was hollow.',
  },
  portuguese_pepper_bid: {
    title: 'Portuguese Factor Pepper Bid',
    rumour: 'Dom Gaspar de Noronha is reportedly filling a ship’s hold with pepper at Vitthala tomorrow.',
    happened: 'Goa factors are bidding aggressively for pepper in Vitthala Bazaar!',
    falseNote: 'The Lisbon fleet sailed early without buying. Vitthala pepper bids fizzled.',
  },
  deccan_skirmish: {
    title: 'Deccan Border Skirmish',
    rumour: 'Drums near the Tungabhadra—nayakas may urgently buy remounts at the Royal Centre.',
    happened: 'Border skirmish north of the river! The Royal Centre is paying a premium for warhorses.',
    falseNote: 'A false alarm at Anegundi—envoys met peacefully and cavalry demand stayed calm.',
  },
  royal_preemption: {
    title: 'Royal Horse Preemption',
    rumour: 'Clerks say the Raya’s Master of Stables may invoke first-refusal price caps on horses.',
    happened: 'Royal Preemption decreed! The crown fixed warhorse prices lower across the capital.',
    falseNote: 'The Raya declined to cap horse prices this watch; free bidding continues.',
  },
  ming_cargo_glut: {
    title: 'Malacca Junk Unloads Ming Ware',
    rumour: 'A Hokkien factor hints that crates of Ming blue-and-white are reaching Vitthala Bazaar.',
    happened: 'A Malacca shipment flooded Vitthala Bazaar—Ming porcelain is at a steep bargain!',
    falseNote: 'The Pulicat road washed out; the Ming crates never reached Pampapura.',
  },
  golconda_find: {
    title: 'Vajrakarur Diamond Strike',
    rumour: 'Assayers in Soolai whisper of a rich new parcel dug at Vajrakarur.',
    happened: 'Fresh Vajrakarur stones hit Soolai Bazaar! Gem prices dropped for buyers with license.',
    falseNote: 'The diggings yielded only quartz and river gravel. Gem prices held firm.',
  },
  coromandel_cyclone: {
    title: 'Coromandel Coast Cyclone',
    rumour: 'Weavers fear a cyclone along the east coast may cut off Coromandel cloth shipments.',
    happened: 'Cyclone on the Coromandel coast! Calico and chintz prices climbed across Pampapura.',
    falseNote: 'East-coast ships outran the gale. Cloth looms remain well supplied.',
  },
  flight_to_gems: {
    title: 'Flight to Portable Wealth',
    rumour: 'Nervous nobles are quietly trading bulky stock for portable diamonds and rubies.',
    happened: 'Flight to safety! Nobles are bidding up gems across every bazaar in the city.',
    falseNote: 'Court tempers cooled overnight and nobles held their coin.',
  },
};

export interface NpcProfile {
  name: string;
  title: string;
  quote: string;
  /** one line per era */
  greetings: readonly [string, string, string];
  /** a practical tip, held back until the upper city opens */
  hint: string;
  services: readonly ('trade' | 'guild' | 'hundi' | 'seat' | 'voyage')[];
}

export const NPC_PROFILES: Record<string, NpcProfile> = {
  gauramma_settiti: {
    name: 'Akkamma Settiti',
    title: 'Elder of the Ayyavole Scales',
    quote: 'Coin you can borrow. Maryada you must grow, like areca, slowly.',
    greetings: [
      'Welcome, child! Carry a few sacks for wages, then buy some pepper; the road south opens to people who are seen working.',
      'A new Raya is crowned. On Day 20 his court looks for a merchant of spotless name.',
      'Pay what you owe and watch which doors stay open.',
    ],
    hint: 'The Guild Hall sells carts, posts contracts and records gifts.',
    services: ['guild', 'hundi'],
  },
  devanna_saraf: {
    name: 'Sannappa the Touchstone',
    title: 'Saraf & Gold-Assayer of Virupaksha Street',
    quote: 'Shaved coin chases honest gold into the strongbox—weigh first, trust second.',
    greetings: [
      'Buy a little at a time; each sack you take makes the next one dearer.',
      'Keep some coin loose for tolls.',
      'When merchants panic they sell at seventy for the hundred. Do not be one of them.',
    ],
    hint: 'Pepper is cheap here (0.78×), dearer in Krishna (1.06×) and dearest in Vitthala (1.38×).',
    services: ['trade', 'hundi'],
  },
  basavanna_kadirampura: {
    name: 'Channappa of the Sluice',
    title: 'Kadirampura Canal Paddy & Betel Grower',
    quote: 'A monsoon is a gamble; a good ditch is a fortune.',
    greetings: [
      'Betel is cheapest right here, but a quarter of it wilts overnight.',
      'Every noble at Pan Supari chews our betel. Bring a cart.',
      'Good harvests fill bellies, even now.',
    ],
    hint: 'Betel from here (0.84×) sells well at Pan Supari (1.12×), with no toll.',
    services: ['trade'],
  },
  bibi_zaynab: {
    name: 'Zubeida Bibi of the Looms',
    title: 'Master of Cloth & Indigo',
    quote: 'Never put the whole monsoon in one boat.',
    greetings: [
      'White cloth is a price; dyed cloth is a conversation. Take some back to Hampi.',
      'Carry two goods when a rumour flies: one whisper in four is false.',
      'War is unkind to slow, heavy goods.',
    ],
    hint: 'Cloth is cheapest here (0.80×), fair in the Moorish Quarter (1.05×) and dear in Vitthala (1.34×).',
    services: ['trade'],
  },
  pattanaswami_timmanna: {
    name: 'Pattanaswami Kempanna',
    title: 'Warden of the Sunka Gates',
    quote: 'The wall has one gate for honest men and no gate for the rest.',
    greetings: [
      'Every cart into Vitthala pays toll. An honoured name pays less.',
      'Try the night road and you may lose your cart, your name and the city.',
      'My guards sleep lightly these days. Keep your books clean.',
    ],
    hint: 'The toll is 4p plus 4.5% of your cargo, less as your Maryada grows.',
    services: ['trade'],
  },
  allasani_peddana: {
    name: 'Allasani Peddana',
    title: 'Poet Laureate of the Bhuvana Vijayam',
    quote: 'A king remembers who paid for the tank long after he forgets who sold the horse.',
    greetings: [
      'A pedlar by the Dibba! Trade fairly, and come back when the new Raya sits.',
      'The court meets here on Day 20. Bring wealth, honour, no debt and no shadow, and I will speak your name.',
      'The golden court has passed into poetry.',
    ],
    hint: 'Gifts to tanks and temples are remembered here longer than sales.',
    services: ['seat'],
  },
  kunjali_kozhikode: {
    name: 'Marakkar Moideen of Calicut',
    title: 'Malabar Spice Caravaneer',
    quote: 'Monsoon or Portuguese, someone always gets paid for carrying the pepper.',
    greetings: [
      'The nobles here pay well for fresh betel and fine things.',
      'Mahanavami runs Days 18 to 20. Everything sells a fifth dearer here!',
      'The coast is thick with Portuguese permits. Listen before you load.',
    ],
    hint: 'Arrive at Pan Supari with a full cart during Mahanavami, Days 18–20.',
    services: ['trade'],
  },
  khwaja_mir_hasan: {
    name: 'Khwaja Behruz of Hormuz',
    title: 'Persian Banker & Hundi Master',
    quote: 'A paper from me is gold in Hormuz; a paper from a stranger is paper.',
    greetings: [
      'Peace upon your ledger. Every foreign house trades here, behind the gates.',
      'My paper can fill your cart today; only remember that it grows at night.',
      'Clear your debts before the court or the ship asks after you.',
    ],
    hint: 'Porcelain (0.74×) and horses (0.78×) bought here sell dear at Pan Supari (1.36×).',
    services: ['hundi', 'trade'],
  },
  lim_wei_chen: {
    name: 'Master Tan Boon-Huat',
    title: 'Hokkien Porcelain & Silk Factor of Malacca',
    quote: 'Tap the bowl, not the seller—the man who cannot tell copy from treasure pays for both.',
    greetings: [
      'My family’s blue-and-white comes from China, and only as far as this stall.',
      'An ox-cart of porcelain is a very good week.',
      'Kings fall; good bowls hold their price.',
    ],
    hint: 'Porcelain is sold only here (0.74×) and is dearest at Pan Supari (1.36×).',
    services: ['trade'],
  },
  nayaka_venkatarama: {
    name: 'Dalavayi Tirumala Nayaka',
    title: 'Master of the Royal Stables',
    quote: 'The crown chooses first, and calls it duty.',
    greetings: [
      'The foreign horse dealers sit just north, past Bhima’s Gate.',
      'Bring me sound Arabian horses and the Royal Centre will pay a fortune.',
      'The frontier stirs. Be quick with what you own.',
    ],
    hint: 'Horses come through Bhima’s Gate; buy them in Vitthala and sell them in the city.',
    services: ['trade'],
  },
  ramaswamy_road_crier: {
    name: 'Singappa the Bell-Crier',
    title: 'Caravan Scout of the Southern Road',
    quote: 'News travels faster than bullocks—which is why the man with the bell eats before the man with the cart.',
    greetings: [
      'Hear the crier! The city pays for supper; Vitthala pays for houses.',
      'Pepper, cloth and gems go in; porcelain and horses come out!',
      'The road south to Chandragiri stands ready, should the walls break.',
    ],
    hint: 'Never cross a toll gate with an empty cart.',
    services: ['trade'],
  },
  duarte_vaz: {
    name: 'Dom Gaspar de Noronha',
    title: 'Portuguese Warhorse Factor from Goa',
    quote: 'Eighteen horses left Hormuz. Fifteen arrived. Shall we discuss the three, or the price of the fifteen?',
    greetings: [
      'Amigo, warhorses are not for pedlars. Earn a name and a cart first.',
      'Horses are cheapest here (0.78×), and the Royal Centre pays dearly (1.36×).',
      'When the crown sets the price of horses, the bargaining is over.',
    ],
    hint: 'Sell horses quickly: each one eats 10p a day.',
    services: ['trade'],
  },
  marco_aniello_ferraro: {
    name: 'Messer Lorenzo Carafa',
    title: 'Neapolitan & Venetian Spice Merchant',
    quote: 'Profit is the rent the world pays a man for carrying things across it.',
    greetings: [
      'In Napoli we ask your name first, then we haggle! Bring me pepper.',
      'You have an eye, amico. After the Golden Age I sail home, perhaps with a partner.',
      'My ship waits from Day 21 to Day 25. Come and see my quiet mountain!',
    ],
    hint: 'He sails on Days 21–25 with one partner: honoured, wealthy and free of debt.',
    services: ['voyage', 'trade'],
  },
  malla_coracle_ferryman: {
    name: 'Honna of the Coracle',
    title: 'Tungabhadra River Boatman',
    quote: 'The river takes its fee from everyone; the toll collector merely keeps the ledger.',
    greetings: [
      'See my basket boat? Across those boulders lies Anegundi.',
      'Everyone pays the river, and everyone pays the gate.',
      'The northern bank has gone strangely quiet.',
    ],
    hint: 'One good load into Vitthala pays the toll many times over.',
    services: ['trade'],
  },
  chinnadevi_veena: {
    name: 'Ranganayaki of the Veena',
    title: 'Salon Virtuoso of Soolai Bazaar',
    quote: 'Every rumour has a price; the trick is knowing when a whisper is a trap.',
    greetings: [
      'Listen at dawn: three rumours in four come true.',
      'Nobles linger here for music and gems.',
      'When lords trade cloth for diamonds, they are packing for a long road.',
    ],
    hint: 'The day’s rumour is written in your Ledger.',
    services: ['trade'],
  },
  nagappa_assayer: {
    name: 'Kallappa of Vajrakarur',
    title: 'Master Diamond Grader',
    quote: 'Breathe on it. Glass keeps your breath; a diamond gives it back.',
    greetings: [
      'No jeweller sells to an unknown face. Come back with 20 Maryada.',
      'Gems are cheapest here (0.84×) and shine in Vitthala (1.32×).',
      'Everyone runs to diamonds in the end, but you cannot eat one.',
    ],
    hint: 'Gems fill their own small pouch, not your cart: 1, 3 or 8 of them.',
    services: ['trade'],
  },
};

export const INSIGHT_TEXT: Record<InsightId, { title: string; lesson: string; modern: string }> = {
  time_for_money: {
    title: 'Labour: Trading Time for Money',
    lesson: 'You traded one watch of daylight for guaranteed coin. Honest wages need no capital and carry no market loss—but your income is strictly capped by the hours in a day.',
    modern: 'salaried/hourly wages provide stability, while scaling wealth requires turning savings into productive capital.',
  },
  employer_risk: {
    title: 'Hiring Labour & Employer Risk',
    lesson: 'Your worker goes home with a guaranteed wage even when the bazaar is slow. The employer keeps the surplus on good days—and absorbs the loss on bad ones.',
    modern: 'fixed payroll obligations create operating leverage—hiring scales revenue but can bankrupt an undercapitalized business in a downturn.',
  },
  spatial_arbitrage: {
    title: 'Spatial Arbitrage',
    lesson: 'The pepper did not change. The place did. You were paid for closing the distance and taking the risk of moving goods where they were scarcer.',
    modern: 'global supply chains and commodity traders narrowing price gaps between regions.',
  },
  liquidity_vs_solvency: {
    title: 'Liquidity vs. Solvency',
    lesson: 'You are rich in cargo and cannot pay a toll or dinner. Wealth you cannot turn into cash today does not stop default.',
    modern: 'profitable businesses failing from cash-flow crunches when obligations come due.',
  },
  leverage_spiral: {
    title: 'Leverage & the Debt Spiral',
    lesson: 'The Hundi grew while you slept. Borrowing multiplies both skillful arbitrage and bad timing—with zero mercy if cash runs dry.',
    modern: 'margin debt and compounding interest amplifying both gains and bankruptcies.',
  },
  comparative_advantage: {
    title: 'Opportunity Cost & Comparative Advantage',
    lesson: 'Every load of betel is a load of silk you did not carry. The true cost of any trade is the better trade your cart gave up.',
    modern: 'capital allocation—measuring returns against your next best alternative.',
  },
  monopoly_preemption: {
    title: 'Monopoly Rent & State Preemption',
    lesson: 'One buyer, and he owns the army. A market price is only free when another bidder is allowed to compete.',
    modern: 'monopsony buyers and price controls distorting supply incentives.',
  },
  carrying_cost: {
    title: 'Inventory Carrying Cost',
    lesson: 'Stock is not savings. Betel rots, porcelain cracks, and warhorses eat every night while you wait for a better price.',
    modern: 'warehousing, depreciation, and working-capital turnover in retail and logistics.',
  },
  asymmetric_information: {
    title: 'Asymmetric Information',
    lesson: 'Someone knew that ship was not coming. Ask who profited from your believing the bazaar whisper.',
    modern: 'insider information, rumour-driven bubbles, and adverse selection in markets.',
  },
  social_capital: {
    title: 'Social Capital & Reputation Collateral',
    lesson: 'No coin bought entry to the gem guild. Kept promises did—trust lowers transaction costs and opens credit.',
    modern: 'credit scores, brand equity, and institutional trust lowering the cost of capital.',
  },
};

export const ENDING_TEXT: Record<
  Ending,
  {
    badge: string;
    title: string;
    subtitle: string;
    story: string;
    richVariant?: string;
    lesson: string;
    historyNote: string;
  }
> = {
  banished: {
    badge: 'ENDING 1 OF 4 · RUIN',
    title: 'Beyond the Granite Walls',
    subtitle: 'Banished from Pampapura',
    story:
      'Pattanaswami Kempanna reads the charge before the bazaar. Akkamma Settiti lowers her brass lamp in silence. Guards escort you through the S-bend of the granite gate, and the timber bar falls behind you. Beyond the Tungabhadra, no guild accepts your word—or your coin.',
    lesson: 'Leverage without liquidity and broken trust destroy the one asset coin cannot buy back.',
    historyNote:
      'What really happened: In 15th/16th-century Vijayanagara, guild blacklisting by associations like the Ayyavole and harsh enforcement by Sunka toll-farmers left bankrupt or dishonest traders with no modern safety net—making risk management a matter of survival.',
  },
  chandragiri: {
    badge: 'ENDING 2 OF 4 · DECLINE',
    title: 'The Road South to Chandragiri',
    subtitle: 'After the Battle of Talikota (1565)',
    story:
      'Day 28 closes in smoke across the Tungabhadra. The capital you knew empties into quiet stone colonnades. With a single bundle and your worn brass balance, you join the long southern column through Kamalapura Gate—by way of Penukonda—toward the fortified hills of Chandragiri.',
    richVariant:
      'Day 28 closes in smoke across the Tungabhadra. You chose not to leave while you could, yet your well-filled carts buy oxen, guards, and safe passage south through Penukonda to Chandragiri. The stalls stand empty, but your house survives.',
    lesson: 'Concentration risk—all of your capital lived inside one city and one political order.',
    historyNote:
      'What really happened: After Krishnadevaraya’s death (1529) and the catastrophic Battle of Talikota (23 January 1565), the Aravidu court evacuated Vijayanagara first to Penukonda and later to Chandragiri (c. 1590s), while Venetian traveller Cesare Federici (1567) recorded the grand bazaars standing silent.',
  },
  vesuvius: {
    badge: 'ENDING 3 OF 4 · THE VOYAGE',
    title: 'The Mountain Across the Sea',
    subtitle: 'Naples & the Buried Ruins of Pompeii',
    story:
      'From Goa you round the Cape aboard a Portuguese carrack with Messer Lorenzo Carafa, arriving among the lemon terraces of the Bay of Naples. Above the vineyard hill locals call La Civita—where farmers turn up ancient painted plaster—you climb for the view and a fine antique lamp. The earth coughs. Vesuvius erupts in a towering wall of ash, claiming you, the lamp, and an immaculate letter of credit. “Chroniclers record no eruption of Vesuvius that year. The chroniclers were not standing where you were.” (Postscript, 1748: An excavator brushes ash from a gold Vijayanagara Varaha. “Strange. This is not Roman.”)',
    lesson: 'Geographic diversification reduces local risk—but never eliminates black-swan tail risk.',
    historyNote:
      'What really happened: Vesuvius buried Pompeii in AD 79 and erupted catastrophically again in 1631 (Pompeii was not formally excavated until 1748). However, right in our Era III window—September 1538—the volcano Monte Nuovo erupted dramatically right across the Bay of Naples in the Campi Flegrei!',
  },
  council: {
    badge: 'ENDING 4 OF 4 · PINNACLE',
    title: 'The Eighth Elephant',
    subtitle: 'Advisor to Emperor Krishnadevaraya',
    story:
      'Mahanavami drums thunder across the Royal Centre. Before the King’s Audience Hall, court poet Allasani Peddana recites verses naming your fair weights, full coffers, and endowed tanks. Emperor Krishnadevaraya gestures to the eighth seat beside his throne: “Poets hold up seven corners of the world. The empire needs someone who can count to hold the eighth.”',
    lesson: 'Private profit reinvested into trust, fair institutions, and public goods compounds into lasting influence.',
    historyNote:
      'What really happened: Krishnadevaraya’s celebrated Ashtadiggajas (“Eight Elephants Supporting the Directions”) were eight renowned Telugu court poets—including Allasani Peddana and Tenali Ramakrishna—while chief minister Timmarusu led statecraft. In Amuktamalyada, Krishnadevaraya himself urged kings to improve harbours and welcome foreign merchants.',
  },
};

export const LOCK_NAME: Record<DistrictLock, string> = {
  krishna_locked: 'Krishna Bazaar', city_locked: 'the upper city', vitthala_locked: 'Vitthala',
};
const NEED: Record<Goal['left'][number]['id'], { label: string; ask: (n: number) => string }> = {
  worth: { label: 'Worth', ask: (n) => `Reach ${n}p worth` },
  worked: { label: 'Shifts', ask: (n) => `Work ${n} shifts` },
  bought: { label: 'Purchases', ask: (n) => `Buy cargo ${n} times` },
  sales: { label: 'Good sales', ask: (n) => `Make ${n} sales at a profit` },
};
export const progressText = (g: Goal) =>
  g.left.map((l) => `${NEED[l.id].label} ${l.have}/${l.need}${l.id === 'worth' ? 'p' : ''}`).join(' · ');
/** The single next thing to do about a closed district: worth first, then practice. Numbers come from GOALS. */
export function lockAsk(s: SimState, lock: DistrictLock): string {
  const goal = nextGoal(s);
  const first = goal?.lock === lock ? goal.left[0] : undefined;
  return first ? NEED[first.id].ask(first.need) : NEED.worth.ask(GOALS.find((g) => g.lock === lock)!.need.worth!);
}
export const isLock = (reason: string): reason is DistrictLock => reason in LOCK_NAME;

export const STAGE_TEXT = [
  '',
  'The road to Krishna Bazaar is open! Pepper sells dearer there.',
  'The upper city is open! You can hire help now.',
  'Vitthala is open, and the guild will lend to you!',
] as const;
export const UNLOCK_TEXT: Partial<Record<Feature, string>> = {
  cart: 'The Guild Hall will sell you a cart now.',
  contracts: 'The Guild Hall has contracts for you now.',
};

export const DEED_TEXT: Record<DeedId, string> = {
  lamps: 'Light a lamp',
  scribe: 'Keep the temple accounts',
  water: 'Pay a water-carrier',
  sluice: 'Count tolls at the sluice',
  errand: 'Run a court errand',
  groom: 'Groom the elephants',
  translate: 'Interpret for travellers',
  guide: 'Guide the pilgrims',
};
export const signed = (n: number) => (n < 0 ? `−${-n}p` : `+${n}p`);
export function deedLabel(id: DeedId): string {
  const d: DeedDef = DEEDS[id];
  return [DEED_TEXT[id], d.watches && '1 watch', signed(d.coin), d.maryada && `+${d.maryada} Maryada`].filter(Boolean).join(' · ');
}

export const REFUSAL_TEXT: Record<string, string> = {
  ended: 'This tale is already told.',
  destitute: 'You have nothing left. Carry loads, or risk the night road.',
  stage_locked: 'Not yet. Keep trading.',
  already_hired: 'Already working for you.',
  not_hired: 'They do not work for you.',
  licence: 'They want a better name first: gems need 20 Maryada, horses 30.',
  vitthala_only: 'Only the foreign merchants in Vitthala sell this.',
  cash: 'Not enough coin.',
  capacity: 'Your pack is full.',
  stock: 'You have none to sell.',
  not_adjacent: 'Too far. Walk there one bazaar at a time.',
  no_watches: 'The day is over. Sleep [N].',
  toll: 'Not enough coin for the toll.',
  credit: 'No one will lend to you right now.',
  max: 'There is no grander cart than yours.',
  contract: 'Not possible right now.',
  deed_done: 'Done for today. Come back tomorrow.',
  deed_away: 'You must be there to do that.',
  porter: 'No daylight left.',
  nightRun: 'No daylight left.',
  seat: 'The court is not ready for you.',
  voyage: 'The ship is not ready for you.',
};

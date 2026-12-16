import type { DistrictId, GoodId } from '../sim/data.ts';
import type { Ending, InsightId } from '../sim/engine.ts';

export const ERA_INFO: Record<number, { name: string; years: string; blurb: string }> = {
  1: {
    name: 'Era I · Before the Crown',
    years: '1505–1509',
    blurb: 'Start debt-free in Hampi Bazaar. Learn honest labour, local trade, and hiring before unlocking Hundi credit and Vitthala.',
  },
  2: {
    name: 'Era II · Krishnadevaraya’s Golden Age',
    years: '1509–1529',
    blurb: 'The empire peaks. Foreign ships flood Goa and Bhatkal. Mahanavami shines — Court Day arrives on Day 20.',
  },
  3: {
    name: 'Era III · The Long Dusk',
    years: '1530–1565',
    blurb: 'Everyday demand cools while gems and warhorses climb. Messer Lorenzo’s ship sails Days 21–25. Talikota looms on Day 28.',
  },
};

export const WATCH_LABELS = ['Night', 'Dusk', 'Afternoon', 'Noon', 'Dawn'] as const;

export const GOOD_INFO: Record<GoodId, { name: string; unit: string; origin: string; note: string }> = {
  betel: { name: 'Betel & Areca', unit: 'basket', origin: 'Krishna canal gardens', note: 'High margin, but 25% spoils each night.' },
  pepper: { name: 'Black Pepper', unit: 'sack', origin: 'Malabar Ghats', note: 'Safe staple. Cheap at Hampi, dearer at Krishna, dearest at Vitthala.' },
  textile: { name: 'Calico & Chintz', unit: 'bolt', origin: 'Coromandel & local looms', note: 'Bulky cloth. Shines once you own a cart.' },
  porcelain: { name: 'Ming Porcelain', unit: 'crate', origin: 'China via Malacca (Vitthala only)', note: 'International import — buy ONLY in Vitthala, sell dear inside the city! 2% breakage.' },
  gem: { name: 'Vajrakarur Gems', unit: 'parcel', origin: 'Golconda & Vajrakarur', note: 'Weightless & volatile. Best export profit in Vitthala. Needs 20 Maryada.' },
  horse: { name: 'Arabian Warhorse', unit: 'steed', origin: 'Ormuz via Portuguese Goa (Vitthala only)', note: 'International import — buy ONLY in Vitthala! Eats 10p/day. Needs 30 Maryada & cart.' },
};

export const DISTRICT_INFO: Record<DistrictId, { name: string; subtitle: string; barks: readonly string[] }> = {
  hampi_bazaar: {
    name: 'Hampi Bazaar',
    subtitle: 'Virupaksha Gopuram & Ayyavole Guild Hall',
    barks: [
      '“Hosa akki, fresh rice! Straight from the Krishna canals!”',
      '“The Portuguese hold Goa now—watch the price of Arabian horses.”',
      '“Mind your purse, brother—a shaved coin rang like tin at noon.”',
      '“Virupaksha’s new tower gleams like gold in the dawn.”',
    ],
  },
  krishna_bazaar: {
    name: 'Krishna Bazaar',
    subtitle: 'Canal Paddy Gardens, Looms & Betel Growers',
    barks: [
      '“Open the sluice before noon or the betel wilts in the heat!”',
      '“Fresh calico bolts from Coromandel—dyed cloth fetches twice as much!”',
      '“Betel baskets leaving at dawn for the Royal Centre!”',
      '“A canal is worth more than gold when the rains come late.”',
    ],
  },
  pan_supari: {
    name: 'Pan Supari & Royal Centre',
    subtitle: 'Mahanavami Dibba, Lotus Mahal, Elephant Stables & Stepped Tank',
    barks: [
      '“Make way for the Raya’s stables! Mahanavami approaches!”',
      '“The aqueduct feeds the Stepped Tank clear from the river.”',
      '“Peddana recites tonight—only merchants of spotless name may attend.”',
      '“Nobles pay a third over market for fresh betel and Ming ware!”',
    ],
  },
  moorish_quarter: {
    name: 'Moorish Quarter (Local)',
    subtitle: 'Nine-Domed Mosque, Watchtower & Local Cavalry Bazaar',
    barks: [
      '“North through Bhima’s Toll Gate lie the foreign factors in Vitthala!”',
      '“Every soldier here wants Ming ware and fine Arabian remounts from beyond the gate.”',
      '“Keep coin in your purse before marching north to Bhima’s Sunka chest.”',
      '“Local calico sells fair here, but real fortune crosses the toll wall.”',
    ],
  },
  vitthala_bazaar: {
    name: 'Vitthala International Bazaar',
    subtitle: 'Foreign Exchange Beyond the Toll Gates · Portugal, Italy, Persia & China',
    barks: [
      '“Eighteen horses sailed from Hormuz; fifteen reached Goa!”',
      '“Blue-and-white Ming porcelain off the Malacca junk—only sold here!”',
      '“The Venetian pays dear for Malabar pepper, Coromandel cloth, and gems!”',
      '“Khwaja Behruz’s hundi is gold in Hormuz—and Sunka guards watch both gates!”',
    ],
  },
  soolai_bazaar: {
    name: 'Soolai Bazaar',
    subtitle: 'Matanga Valley Salons & Vajrakarur Gem Row',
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
  id: string;
  name: string;
  title: string;
  culture: string;
  quote: string;
  greetings: Record<number, string>;
  hint: string;
  services: readonly ('trade' | 'guild' | 'hundi' | 'seat' | 'voyage')[];
}

export const NPC_PROFILES: Record<string, NpcProfile> = {
  gauramma_settiti: {
    id: 'gauramma_settiti',
    name: 'Akkamma Settiti',
    title: 'Elder of the Ayyavole Scales',
    culture: 'Kannada · Hampi Bazaar',
    quote: 'Coin you can borrow. Maryada you must grow, like areca, slowly.',
    greetings: {
      1: 'Welcome to Hampi Bazaar! Let us keep things simple at first: work one watch for honest wages, then buy a sack of pepper right here. Once you know the scales, carry it south to Krishna Bazaar, where it sells dearer. And guard your Maryada, your honour: it opens doors coin cannot.',
      2: 'Krishnadevaraya’s coronation has opened the world’s roads. Grow your Maryada through contracts and endowments—on Day 20, the Court seeks a merchant of spotless name.',
      3: 'The Raya’s twilight makes cautious men rich and greedy men homeless. Keep your debts paid and watch which doors remain open.',
    },
    hint: 'Visit the Guild Hall or speak with me anytime for Hundi credit, Guild Contracts, Cart Upgrades, or Civic Endowments.',
    services: ['guild', 'hundi'],
  },
  devanna_saraf: {
    id: 'devanna_saraf',
    name: 'Sannappa the Touchstone',
    title: 'Saraf & Gold-Assayer of Virupaksha Street',
    culture: 'Kannada · Hampi Bazaar',
    quote: 'Shaved coin chases honest gold into the strongbox—weigh first, trust second.',
    greetings: {
      1: 'Every panam you spend moves the bazaar’s price! Watch the price tick upward as you buy in bulk, and never dump a whole cart into one stall.',
      2: 'Gold Varahas from Goa, silver Taras from the coast—all of them cross my balance. Keep cash on hand for Sunka tolls so you never stall at a gate.',
      3: 'When merchants panic, they sell goods at seventy paise on the panam just to pay rent. Liquidity is survival.',
    },
    hint: 'Buy Pepper here in Hampi Bazaar (0.78× base) and carry it one road south to Krishna Bazaar (1.06×), or across the toll gates to Vitthala (1.38×)!',
    services: ['trade', 'hundi'],
  },
  basavanna_kadirampura: {
    id: 'basavanna_kadirampura',
    name: 'Channappa of the Sluice',
    title: 'Kadirampura Canal Paddy & Betel Grower',
    culture: 'Kannada · Krishna Bazaar',
    quote: 'A monsoon is a speculation; an irrigation ditch is capital.',
    greetings: {
      1: 'Our canals keep Krishna Bazaar green! Betel leaf is cheapest right here—but do not sleep on it, for a quarter wilts overnight.',
      2: 'Every noble at Pan Supari chews our betel and wears our calico. Buy a Handcart at the Guild Hall so you can move bolts in volume.',
      3: 'Good harvests fill bellies, yet even the canals cannot save a trader who borrows more than his cart can earn.',
    },
    hint: 'Betel bought here in Krishna Bazaar (0.84×) sells cleanly in Pan Supari (1.12×) with zero tolls—or in Vitthala (1.24×)!',
    services: ['trade'],
  },
  bibi_zaynab: {
    id: 'bibi_zaynab',
    name: 'Zubeida Bibi of the Looms',
    title: 'Master Textile & Indigo Broker',
    culture: 'Kannada Muslim · Krishna Bazaar',
    quote: 'Never put the whole monsoon in one boat.',
    greetings: {
      1: 'White cloth is a price; dyed cloth is a conversation. Carry Krishna textiles to Pan Supari or across Bhima’s Toll Gate to Vitthala and watch the spread.',
      2: 'Spread your cargo across two goods when a rumour flies. Three times in four a whisper is true; the fourth time ruins the reckless.',
      3: 'War clouds over the Deccan punish slow bulk goods. Diversify before the gates grow nervous.',
    },
    hint: 'Textiles are cheapest here (0.80×), fetch solid coin in Moorish Quarter (1.05×), and boom in Vitthala (1.34×)!',
    services: ['trade'],
  },
  pattanaswami_timmanna: {
    id: 'pattanaswami_timmanna',
    name: 'Pattanaswami Kempanna',
    title: 'Warden of the Sunka Gates',
    culture: 'Kannada · Royal Centre',
    quote: 'The wall has one gate for honest men and no gate for the rest.',
    greetings: {
      1: 'Talarigatta and Bhima’s Gate levy Sunka on every cart entering or leaving Vitthala. High Maryada cuts your toll by up to 40%.',
      2: 'Sneak the Night Road and you may dodge coin—or lose your entire cart, twenty Maryada, and your freedom if you cannot pay the fine.',
      3: 'The treasury is tight and my guards sleep lightly. Keep your books clean if you hope to stand before the court.',
    },
    hint: 'Always keep enough liquid panam to pay Sunka tolls (4p + 4.5% of cargo). High Heat makes Night Road capture almost certain.',
    services: ['trade'],
  },
  allasani_peddana: {
    id: 'allasani_peddana',
    name: 'Allasani Peddana',
    title: 'Poet Laureate of the Bhuvana Vijayam',
    culture: 'Telugu · Royal Centre (Historical)',
    quote: 'A king remembers who paid for the tank long after he forgets who sold the horse.',
    greetings: {
      1: 'A humble pedlar by Mahanavami Dibba! Trade honestly, repay your debts, and return when the new Raya ascends.',
      2: 'The Raya’s court gathers right here at Pan Supari on Day 20! Bring 4,000+ panam net worth, 50+ Maryada, zero debt, and zero Heat—and I shall propose you for the Eighth Seat.',
      3: 'The golden court of Day 20 has passed into poetry. Guard your wealth now, for darker seasons gather north of the Tungabhadra.',
    },
    hint: 'Endowing temples/tanks at the Guild Hall (+6 Maryada) and completing Guild Contracts (+5 Maryada) are the fastest path to 50 Maryada.',
    services: ['seat'],
  },
  kunjali_kozhikode: {
    id: 'kunjali_kozhikode',
    name: 'Marakkar Moideen of Calicut',
    title: 'Malabar Spice Caravaneer',
    culture: 'Malabari Mappila · Pan Supari',
    quote: 'Monsoon or Portuguese, someone always gets paid for carrying the pepper.',
    greetings: {
      1: 'Nobles inside the Royal Enclosure pay handsomely for fresh betel, Ming porcelain, and Arabian warhorses.',
      2: 'Days 18 to 20 are Mahanavami—the nine nights of royal parade! Everything sells 20% higher right here at Pan Supari.',
      3: 'The western coast is thick with Portuguese permits. Watch the news before committing your last cart.',
    },
    hint: 'Plan a big delivery of Betel, Porcelain, or Horses into Pan Supari during Mahanavami (Days 18–20) for a +20% festival surge!',
    services: ['trade'],
  },
  khwaja_mir_hasan: {
    id: 'khwaja_mir_hasan',
    name: 'Khwaja Behruz of Hormuz',
    title: 'Persian Banker & Hundi Master',
    culture: 'Persian (Hormuz) · Vitthala International Exchange',
    quote: 'A paper from me is gold in Hormuz; a paper from a stranger is paper.',
    greetings: {
      1: 'Peace upon your ledger. Every foreign house—Persian, Portuguese, Neapolitan, and Chinese—trades exclusively here in Vitthala behind the Sunka toll gates.',
      2: 'Leverage multiplies wisdom and folly alike. Borrow Hundi here to fill your cart with Ming porcelain or horses, then pay the toll back into the Royal Centre!',
      3: 'When empires tremble, credit tightens. Clear your debts before Day 20 if you seek the court, or before Day 21 if you seek the Neapolitan’s ship.',
    },
    hint: 'Buy Ming Porcelain (0.74×) or Horses (0.78×) exclusively here in Vitthala, cross Bhima’s or Talarigatta Toll Gate, and sell at Pan Supari (1.36×)!',
    services: ['hundi', 'trade'],
  },
  lim_wei_chen: {
    id: 'lim_wei_chen',
    name: 'Master Tan Boon-Huat',
    title: 'Hokkien Porcelain & Silk Factor of Malacca',
    culture: 'Hokkien Chinese · Vitthala International Exchange',
    quote: 'Tap the bowl, not the seller—the man who cannot tell copy from treasure pays for both.',
    greetings: {
      1: 'My family’s Ming blue-and-white crates sail from China through Malacca and are sold only here in Vitthala Bazaar! Local internal traders cannot supply them.',
      2: 'An Ox-Cart turns Ming porcelain into a river of gold once you cross Bhima’s or Talarigatta Gate back to the Royal Centre.',
      3: 'Even when kings fall, fine blue-and-white holds value—so long as you pay the Sunka toll honestly.',
    },
    hint: 'Porcelain can ONLY be purchased here in Vitthala Bazaar (0.74×) and fetches top coin at Pan Supari / Royal Centre (1.36×)!',
    services: ['trade'],
  },
  nayaka_venkatarama: {
    id: 'nayaka_venkatarama',
    name: 'Dalavayi Tirumala Nayaka',
    title: 'Master of the Royal Stables',
    culture: 'Telugu–Kannada · Moorish & Cavalry Quarter (Local)',
    quote: 'First refusal is a monopoly the crown calls duty and prices as it pleases.',
    greetings: {
      1: 'Our local cavalry quarter sits just south of Bhima’s Toll Gate. Cross north into Vitthala to meet the foreign horse and porcelain factors.',
      2: 'Bring sound Arabian warhorses back through Bhima’s Gate from Dom Gaspar in Vitthala—the Royal Centre pays a fortune for remounts!',
      3: 'The northern frontier stirs. Only merchants who brave the Sunka gates build the wealth needed for the trials ahead.',
    },
    hint: 'Bhima’s Toll Gate right north of here leads directly into Vitthala International Bazaar. Local bazaars buy imports high!',
    services: ['trade'],
  },
  ramaswamy_road_crier: {
    id: 'ramaswamy_road_crier',
    name: 'Singappa the Bell-Crier',
    title: 'Caravan Scout of the Southern Road',
    culture: 'Tamil–Kannada · Moorish Quarter (Local)',
    quote: 'News travels faster than bullocks—which is why the man with the bell eats before the man with the cart.',
    greetings: {
      1: 'Hear the crier! Local trade inside the city pays supper, but real wealth demands crossing Talarigatta or Bhima’s Toll Gate into Vitthala International Bazaar!',
      2: 'Export Hampi pepper, Krishna calico, and Soolai gems INTO Vitthala for foreign gold—then carry Ming porcelain and Arabian steeds OUT through the customs gate!',
      3: 'The road south to Chandragiri stands ready should Talikota break our walls. Watch every dawn’s rumour in your Ledger.',
    },
    hint: 'Round-trip arbitrage across the toll gates (export Pepper/Cloth/Gems → Vitthala, import Porcelain/Horses → Royal Centre) is how great houses are built!',
    services: ['trade'],
  },
  duarte_vaz: {
    id: 'duarte_vaz',
    name: 'Dom Gaspar de Noronha',
    title: 'Portuguese Warhorse Factor from Goa',
    culture: 'Portuguese (Goa) · Vitthala International Exchange',
    quote: 'Eighteen horses left Hormuz. Fifteen arrived. Shall we discuss the three, or the price of the fifteen?',
    greetings: {
      1: 'Amigo, Arabian warhorses are not for backpack pedlars! Earn 30 Maryada and a Cart, then come buy steeds at my corral.',
      2: 'Horses are cheapest right here in Vitthala (0.78×) and fetch a fortune at the Royal Centre (1.36×)—just remember each horse eats 10 panam a day!',
      3: 'Watch for Royal Preemption decrees. When the crown sets the price of cavalry, free-market margins vanish overnight.',
    },
    hint: 'Never buy warhorses unless you can move them quickly to Pan Supari—10 panam/day feed + 3% overnight loss eats idle capital.',
    services: ['trade'],
  },
  marco_aniello_ferraro: {
    id: 'marco_aniello_ferraro',
    name: 'Messer Lorenzo Carafa',
    title: 'Neapolitan & Venetian Spice Merchant',
    culture: 'Italian (Naples) · Vitthala International Exchange',
    quote: 'Profit is the rent the world pays a man for carrying things across it.',
    greetings: {
      1: 'In Venice they weigh your pepper; in Napoli we ask your name first, then we haggle! Bring me pepper from Hampi and I will pay well.',
      2: 'You have an eye for margins, amico! Build your fortune. When the Golden Age fades after Day 20, I shall sail home to Naples—perhaps with a partner.',
      3: 'My carrack waits at Goa (Days 21–25)! With 1,500+ panam net worth, 30+ Maryada, and zero debt, sail with me to Italy and see my quiet mountain near Pompeii!',
    },
    hint: 'Between Days 21 and 25, speak to me here in Vitthala Bazaar (1,500+ net worth, 30+ Maryada, debt-free) to accept the Voyage to Italy!',
    services: ['voyage', 'trade'],
  },
  malla_coracle_ferryman: {
    id: 'malla_coracle_ferryman',
    name: 'Honna of the Coracle',
    title: 'Tungabhadra River Boatman',
    culture: 'Kannada–Telugu · Vitthala Riverbank',
    quote: 'The river takes its fee from everyone; the toll collector merely keeps the ledger.',
    greetings: {
      1: 'See my basket boat bobbing on the Tungabhadra? Across those boulders lies Anegundi—and down this road lies Talarigatta Toll Gate.',
      2: 'Caravans pour in from Goa, Hormuz, and Malacca. The wise trader checks whether paying the Sunka toll beats walking empty-handed.',
      3: 'The northern bank has gone strangely quiet. Armies are gathering across the Deccan.',
    },
    hint: 'Travelling across Talarigatta or Bhima’s Gate costs Sunka coin, but Vitthala’s international margins more than repay it!',
    services: ['trade'],
  },
  chinnadevi_veena: {
    id: 'chinnadevi_veena',
    name: 'Ranganayaki of the Veena',
    title: 'Salon Virtuoso of Soolai Bazaar',
    culture: 'Telugu–Kannada · Soolai Bazaar',
    quote: 'Every rumour has a price; the trick is knowing when a whisper is a trap.',
    greetings: {
      1: 'Welcome to Soolai Bazaar beneath Matanga Hill! Listen closely to each dawn’s rumour—three times in four it predicts tomorrow’s market shock.',
      2: 'Nobles linger here for music and Vajrakarur gems. Reach 20 Maryada and the gem dealers will unlock their strongboxes for you.',
      3: 'Court gossip grows grim. When lords trade cloth for diamonds, they are packing light for a long road south.',
    },
    hint: 'Check the overnight news in your Ledger [L] every morning—false rumours teach Asymmetric Information!',
    services: ['trade'],
  },
  nagappa_assayer: {
    id: 'nagappa_assayer',
    name: 'Kallappa of Vajrakarur',
    title: 'Master Diamond Grader',
    culture: 'Kannada · Soolai Bazaar',
    quote: 'Breathe on it. Glass keeps your breath; a diamond gives it back.',
    greetings: {
      1: 'Gems weigh nothing in your pack, yet no jeweller sells to an unknown face. Build 20 Maryada first—social capital opens locked doors.',
      2: 'Soolai Bazaar has the cheapest gems in the valley (0.84×). Carry them one watch past Talarigatta to Vitthala (1.32×) for huge weightless profit!',
      3: 'In uncertain times everyone flees into diamonds—but remember: you cannot eat a gem if you run out of cash for tolls.',
    },
    hint: 'Gems take 0 cargo weight (limited only by cart slots: 1 / 3 / 8) and yield massive margins from Soolai → Vitthala.',
    services: ['trade'],
  },
};

export const INSIGHT_TEXT: Record<InsightId, { title: string; lesson: string; modern: string }> = {
  time_for_money: {
    title: 'Labour: Trading Time for Money',
    lesson: 'You traded one watch of daylight for guaranteed coin. Honest wages need no capital and carry no market loss—but your income is strictly capped by the hours in a day.',
    modern: 'Modern parallel: salaried/hourly wages provide stability, while scaling wealth requires turning savings into productive capital.',
  },
  employer_risk: {
    title: 'Hiring Labour & Employer Risk',
    lesson: 'Your worker goes home with a guaranteed wage even when the bazaar is slow. The employer keeps the surplus on good days—and absorbs the loss on bad ones.',
    modern: 'Modern parallel: fixed payroll obligations create operating leverage—hiring scales revenue but can bankrupt an undercapitalized business in a downturn.',
  },
  spatial_arbitrage: {
    title: 'Spatial Arbitrage',
    lesson: 'The pepper did not change. The place did. You were paid for closing the distance and taking the risk of moving goods where they were scarcer.',
    modern: 'Modern parallel: global supply chains and commodity traders narrowing price gaps between regions.',
  },
  liquidity_vs_solvency: {
    title: 'Liquidity vs. Solvency',
    lesson: 'You are rich in cargo and cannot pay a toll or dinner. Wealth you cannot turn into cash today does not stop default.',
    modern: 'Modern parallel: profitable businesses failing from cash-flow crunches when obligations come due.',
  },
  leverage_spiral: {
    title: 'Leverage & the Debt Spiral',
    lesson: 'The Hundi grew while you slept. Borrowing multiplies both skillful arbitrage and bad timing—with zero mercy if cash runs dry.',
    modern: 'Modern parallel: margin debt and compounding interest amplifying both gains and bankruptcies.',
  },
  comparative_advantage: {
    title: 'Opportunity Cost & Comparative Advantage',
    lesson: 'Every load of betel is a load of silk you did not carry. The true cost of any trade is the better trade your cart gave up.',
    modern: 'Modern parallel: capital allocation—measuring returns against your next best alternative.',
  },
  monopoly_preemption: {
    title: 'Monopoly Rent & State Preemption',
    lesson: 'One buyer, and he owns the army. A market price is only free when another bidder is allowed to compete.',
    modern: 'Modern parallel: monopsony buyers and price controls distorting supply incentives.',
  },
  carrying_cost: {
    title: 'Inventory Carrying Cost',
    lesson: 'Stock is not savings. Betel rots, porcelain cracks, and warhorses eat every night while you wait for a better price.',
    modern: 'Modern parallel: warehousing, depreciation, and working-capital turnover in retail and logistics.',
  },
  asymmetric_information: {
    title: 'Asymmetric Information',
    lesson: 'Someone knew that ship was not coming. Ask who profited from your believing the bazaar whisper.',
    modern: 'Modern parallel: insider information, rumour-driven bubbles, and adverse selection in markets.',
  },
  social_capital: {
    title: 'Social Capital & Reputation Collateral',
    lesson: 'No coin bought entry to the gem guild. Kept promises did—trust lowers transaction costs and opens credit.',
    modern: 'Modern parallel: credit scores, brand equity, and institutional trust lowering the cost of capital.',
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
    lesson: 'Capitalism Lesson: Leverage without liquidity and broken trust destroy the one asset coin cannot buy back.',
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
    lesson: 'Capitalism Lesson: Concentration risk—all of your capital lived inside one city and one political order.',
    historyNote:
      'What really happened: After Krishnadevaraya’s death (1529) and the catastrophic Battle of Talikota (23 January 1565), the Aravidu court evacuated Vijayanagara first to Penukonda and later to Chandragiri (c. 1590s), while Venetian traveller Cesare Federici (1567) recorded the grand bazaars standing silent.',
  },
  vesuvius: {
    badge: 'ENDING 3 OF 4 · THE VOYAGE',
    title: 'The Mountain Across the Sea',
    subtitle: 'Naples & the Buried Ruins of Pompeii',
    story:
      'From Goa you round the Cape aboard a Portuguese carrack with Messer Lorenzo Carafa, arriving among the lemon terraces of the Bay of Naples. Above the vineyard hill locals call La Civita—where farmers turn up ancient painted plaster—you climb for the view and a fine antique lamp. The earth coughs. Vesuvius erupts in a towering wall of ash, claiming you, the lamp, and an immaculate letter of credit. “Chroniclers record no eruption of Vesuvius that year. The chroniclers were not standing where you were.” (Postscript, 1748: An excavator brushes ash from a gold Vijayanagara Varaha. “Strange. This is not Roman.”)',
    lesson: 'Capitalism Lesson: Geographic diversification reduces local risk—but never eliminates black-swan tail risk.',
    historyNote:
      'What really happened: Vesuvius buried Pompeii in AD 79 and erupted catastrophically again in 1631 (Pompeii was not formally excavated until 1748). However, right in our Era III window—September 1538—the volcano Monte Nuovo erupted dramatically right across the Bay of Naples in the Campi Flegrei!',
  },
  council: {
    badge: 'ENDING 4 OF 4 · PINNACLE',
    title: 'The Eighth Elephant',
    subtitle: 'Advisor to Emperor Krishnadevaraya',
    story:
      'Mahanavami drums thunder across the Royal Centre. Before the King’s Audience Hall, court poet Allasani Peddana recites verses naming your fair weights, full coffers, and endowed tanks. Emperor Krishnadevaraya gestures to the eighth seat beside his throne: “Poets hold up seven corners of the world. The empire needs someone who can count to hold the eighth.”',
    lesson: 'Capitalism Lesson: Private profit reinvested into trust, fair institutions, and public goods compounds into lasting influence.',
    historyNote:
      'What really happened: Krishnadevaraya’s celebrated Ashtadiggajas (“Eight Elephants Supporting the Directions”) were eight renowned Telugu court poets—including Allasani Peddana and Tenali Ramakrishna—while chief minister Timmarusu led statecraft. In Amuktamalyada, Krishnadevaraya himself urged kings to improve harbours and welcome foreign merchants.',
  },
};

export const REFUSAL_TEXT: Record<string, string> = {
  ended: 'This run has already concluded.',
  destitute: 'You are destitute! Work as a porter or risk the Night Road to recover.',
  tutorial_hampi_only: 'Finish your Hampi Bazaar basics first: work 1 watch and buy your first cargo to open the city roads!',
  vitthala_locked: 'Learn local bazaar trade first (make a profit across local bazaars) to unlock Vitthala International Bazaar!',
  learn_first: 'Hundi borrowing is locked until you master local trade & wages first (unlocks at Stage 2).',
  stage_locked: 'Not unlocked yet—finish your current learning step first.',
  already_hired: 'You already employ this worker.',
  not_hired: 'You do not currently employ this worker.',
  licence: 'Guild license required! Build more Maryada first (20 for Gems, 30 for Warhorses).',
  vitthala_only: 'International import! Only foreign merchants in Vitthala Bazaar (beyond the Sunka Toll Gates) sell this.',
  cash: 'Not enough liquid panam on hand.',
  capacity: 'Your pack/cart is full! Sell cargo or upgrade your cart at the Guild Hall.',
  stock: 'You do not hold any of this good to sell.',
  not_adjacent: 'You can only travel to an adjacent district on the ring.',
  no_watches: 'No daylight watches left! End the day [N] to rest and settle accounts.',
  toll: 'Not enough cash to pay the Sunka gate toll! Sell cargo or risk the Night Road.',
  credit: 'Hundi credit unavailable (repay existing loan or raise your Maryada).',
  max: 'You already own the grandest Ox-Cart in Pampapura.',
  contract: 'Cannot accept or deliver this contract right now.',
  porter: 'No watches left today to work as a porter.',
  nightRun: 'No watches left today for a night run.',
  seat: 'You do not yet meet the Court Day 20 requirements at Pan Supari.',
  voyage: 'Messer Lorenzo’s voyage is only open Days 21–25 at Vitthala (1,500+ worth, 30+ Maryada, debt-free).',
};

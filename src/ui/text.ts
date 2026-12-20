import { C, CHOICES, DEEDS, DISTRICT_IDS, FEATURE, GOOD, GOODS, HOMES, OPENS_AT, SEASONS } from '../sim/data.ts';
import type { ChoiceDef, ChoiceId, DeedDef, DeedId, DistrictId, DistrictLock, Feature, GoodId, HomeId, Path, Pricing, SeasonId, StandKind, Tally, Tier } from '../sim/data.ts';
import { levelGoals, pathOf, seasonOf } from '../sim/engine.ts';
import type { Ending, Goal, InsightId, SimState } from '../sim/engine.ts';
import { onLang, overlay, t } from './i18n.ts';

/**
 * House rule (Issue #3, "people hate reading"): no string here that reaches the screen unasked is longer than
 * MAX_WORDS. Longer history lives only inside closed folds. A test counts.
 */
export const MAX_WORDS = 14;

export const ICON = { coin: '🪙', worth: '💰', maryada: '★', watch: '⏳', heat: '🔥', load: '🎒', day: '☀' } as const;
export const signed = (n: number) => (n < 0 ? `−${-n}` : `+${n}`);
/** "🪙+18 ★+1": every cost and reward in the game is written this way. */
export const gains = (g: { coin?: number; maryada?: number; heat?: number; watches?: number }) =>
  [g.watches && `${ICON.watch}${g.watches}`, g.coin && ICON.coin + signed(g.coin), g.maryada && ICON.maryada + signed(g.maryada), g.heat && ICON.heat + signed(g.heat)].filter(Boolean).join(' ');

export let TIER_INFO: Record<Tier, { mark: string; name: string }> = {
  1: { mark: '🏛 I', name: 'Timber & Scaffolds' }, 2: { mark: '🏛 II', name: 'Coronation Boom' },
  3: { mark: '🏛 III', name: 'Golden Metropolis' }, 4: { mark: '🏛 IV', name: 'The Long Dusk' },
};

/** The HUD shows the icon; the ledger adds the note. */
export let SEASON_INFO: Record<SeasonId, { icon: string; name: string; note: string }> = {
  summer: { icon: '☀️', name: 'Summer', note: 'Coast ships crowd Vitthala: pepper sells high, imports come cheaper.' },
  monsoon: { icon: '🌧️', name: 'Monsoon', note: 'The river swells and the ferry costs double; betel lush, cloth and pepper tight.' },
  festival: { icon: '🪔', name: 'Mahanavami', note: 'The Royal Centre pays a fifth more, and every stand booms.' },
  harvest: { icon: '🌾', name: 'Harvest', note: 'Granaries full: betel and cloth cheap, and the river calm.' },
};

export let GOOD_INFO: Record<GoodId, { icon: string; name: string; note?: string }> = {
  betel: { icon: '🍃', name: 'Betel', note: 'wilts overnight' },
  pepper: { icon: '⚫', name: 'Pepper' },
  textile: { icon: '🧵', name: 'Cloth' },
  porcelain: { icon: '🏺', name: 'Porcelain' },
  gem: { icon: '💎', name: 'Gems' },
  horse: { icon: '🐎', name: 'Warhorse', note: 'eats 🪙10 a day' },
};

export let DISTRICT_NAME: Record<DistrictId, string> = {
  hampi_bazaar: 'Hampi Bazaar', krishna_bazaar: 'Krishna Bazaar', pan_supari: 'Pan Supari & Royal Centre',
  moorish_quarter: 'Moorish Quarter', vitthala_bazaar: 'Vitthala Bazaar', soolai_bazaar: 'Soolai Bazaar',
  kamalapura: 'Kamalapura', anegundi: 'Anegundi Citadel',
};
export let SHORT_DISTRICT: Record<DistrictId, string> = {
  hampi_bazaar: 'Hampi', krishna_bazaar: 'Krishna', pan_supari: 'Royal', moorish_quarter: 'Moorish',
  vitthala_bazaar: 'Vitthala', soolai_bazaar: 'Soolai', kamalapura: 'Kamalapura', anegundi: 'Anegundi',
};

// ---------- the eight stands: who lets them out, and the prices a trader can set ----------
export let STAND_NAME: Record<DistrictId, string> = {
  hampi_bazaar: 'Hemakuta Garland Stand', krishna_bazaar: 'Canal Cloth Stand', pan_supari: 'Royal Betel Stand',
  moorish_quarter: 'Caravan Road Stand', vitthala_bazaar: 'Chariot Street Stand', soolai_bazaar: 'Gem Row Stand',
  kamalapura: 'Caravan Yard Stand', anegundi: 'Anegundi Citadel Stand',
};
export let STAND_KIND: Record<StandKind, { prompt: string; line: string }> = {
  rent: { prompt: '🧺 Stand to rent', line: 'Pilgrims come and go; the rent comes every night.' },
  tender: { prompt: '📜 Sealed tender', line: 'One sealed bid: the guild weighs your coin and your name.' },
  auction: { prompt: '🔨 Open auction', line: 'Bid aloud, and know when to walk away.' },
};
/** Who bids against the trader: the guild's two regulars, or the one loud rival at an auction. */
export const TENDER_RIVALS = ['Bellary Syndicate', 'Chetti Guild'] as const;
export const AUCTION_RIVAL: Partial<Record<DistrictId, string>> = { moorish_quarter: 'Hormuz Factor', vitthala_bazaar: 'Goan Horse Cartel', anegundi: 'Goan Horse Cartel' };
/** The two rival houses, one line each, said wherever they bid against the trader. */
export let RIVAL_LINE: Record<string, string> = {
  'Bellary Syndicate': 'Bellary: “Coin is loud, but our name is older.”',
  'Goan Horse Cartel': 'The Cartel: “Horses, harbours, stands: we buy whatever moves.”',
};
/** What the rival shouts with each of his bids, first to last. */
export let CALLOUTS: readonly string[] = ['A fair corner. I open!', 'My ship paid for bigger corners than this!', 'My last word, and my uncle will weep!'];
export let PRICING_INFO: Record<Pricing, { icon: string; name: string }> = {
  volume: { icon: '⚡', name: 'Volume' }, fair: { icon: '⚖', name: 'Fair' }, luxury: { icon: '✨', name: 'Luxury' },
};

export let HOME_INFO: Record<HomeId, { name: string; line: string }> = {
  loft: { name: 'Pilgrims’ Loft', line: 'A mat, a lamp, and Virupaksha’s bells for a clock.' },
  canal: { name: 'Canal House', line: 'Cool walls by the water, and a chest with a lock.' },
  townhouse: { name: 'Gem Row Townhouse', line: 'Two floors, a carved door, and neighbours who bow first.' },
  haveli: { name: 'Royal Haveli', line: 'A courtyard, a swing, and the palace drums at dusk.' },
};
/** Heard at the Traveler's Table, one a day. */
export let GOSSIP: readonly string[] = [
  'A Persian swears this city is bigger than Rome. Nobody here has seen Rome.',
  'The elephants get breakfast before the ministers. They also complain less.',
  'Honna sold the same river fish twice before noon.',
  'Dom Gaspar’s parrot now bargains better than Dom Gaspar.',
  'Somebody paid in pepper at the bath-house. Everyone sneezed.',
  'The stone chariot does not roll. Pilgrims push it every year.',
  'A Nayaka lost his sandals at the temple and left with better ones.',
];

export let EVENT_TEXT: Record<string, { rumour: string; happened: string }> = {
  monsoon_flood: { rumour: 'Heavy clouds over the Ghats: betel may run short.', happened: 'The Ghats flooded, and betel is dear everywhere!' },
  malabar_convoy: { rumour: 'A hundred bullocks of pepper are climbing the western road.', happened: 'The convoy is in: pepper is cheap in Hampi and Soolai!' },
  portuguese_galleon: { rumour: 'Sailors swear a horse ship just anchored off Bhatkal.', happened: 'Fresh warhorses landed: cheaper in Vitthala and the Moorish Quarter!' },
  portuguese_pepper_bid: { rumour: 'Dom Gaspar means to fill a whole ship with pepper.', happened: 'Goa is bidding high for pepper in Vitthala!' },
  deccan_skirmish: { rumour: 'War drums by the river: captains may want horses.', happened: 'A border fight! The Royal Centre pays dearly for warhorses.' },
  royal_preemption: { rumour: 'Clerks say the Raya may fix the price of horses.', happened: 'The Raya has fixed the price of horses, and it is low.' },
  ming_cargo_glut: { rumour: 'Crates of blue-and-white are on the road to Vitthala.', happened: 'Ming bowls are stacked to the roof in Vitthala: cheap!' },
  golconda_find: { rumour: 'They are digging bright stones at Vajrakarur.', happened: 'A diamond strike! Gems are cheap in Soolai.' },
  coromandel_cyclone: { rumour: 'Weavers fear a storm along the east coast.', happened: 'A cyclone sank the cloth ships: cloth is dear everywhere!' },
  flight_to_gems: { rumour: 'Nervous nobles are quietly buying stones.', happened: 'Nobles want wealth they can carry: gems are dear everywhere!' },
};
export let FALSE_RUMOUR = 'Yesterday’s whisper was only a whisper.';

export interface NpcProfile {
  name: string;
  title: string;
  /** one line per era */
  greetings: readonly [string, string, string];
  services: readonly ('trade' | 'guild' | 'hundi' | 'seat' | 'voyage')[];
}

export let NPC_PROFILES: Record<string, NpcProfile> = {
  gauramma_settiti: {
    name: 'Akkamma Settiti', title: 'Elder of the Guild',
    greetings: ['Work a little, buy a little, and follow the golden arrow, child.', 'Coin you can borrow; Maryada you must grow, slowly, like areca.', 'Pay what you owe, and watch which doors stay open.'],
    services: ['guild', 'hundi'],
  },
  devanna_saraf: {
    name: 'Sannappa the Touchstone', title: 'Gold-assayer',
    greetings: ['Buy a little at a time: each sack makes the next one dearer.', 'Always keep some coin loose for the toll.', 'Panicked men sell at seventy for the hundred. Do not be one.'],
    services: ['trade', 'hundi'],
  },
  basavanna_kadirampura: {
    name: 'Channappa of the Sluice', title: 'Betel grower',
    greetings: ['My betel is cheap, but a quarter of it wilts overnight.', 'Every noble at Pan Supari chews our betel.', 'Good harvests fill bellies, even now.'],
    services: ['trade'],
  },
  bibi_zaynab: {
    name: 'Zubeida Bibi', title: 'Master of the looms',
    greetings: ['Cloth is cheapest at my door; take some back to Hampi.', 'Never put the whole monsoon in one boat.', 'War is unkind to slow, heavy goods.'],
    services: ['trade'],
  },
  pattanaswami_timmanna: {
    name: 'Pattanaswami Kempanna', title: 'Warden of the Sunka gates',
    greetings: ['Every cart into Vitthala pays; an honoured name pays less.', 'One gate for honest men, and no gate for the rest.', 'My guards sleep lightly these days. Keep clean books.'],
    services: ['trade'],
  },
  allasani_peddana: {
    name: 'Allasani Peddana', title: 'Poet of the Raya’s court',
    greetings: ['Trade fairly, pedlar, and come back when the new Raya sits.', `Bring wealth, honour and clean hands on Day ${C.courtDay}; I will speak.`, 'The golden court has passed into poetry.'],
    services: ['seat'],
  },
  kunjali_kozhikode: {
    name: 'Marakkar Moideen', title: 'Spice caravaneer of Calicut',
    greetings: ['Monsoon or Portuguese, someone always gets paid to carry pepper.', 'All Mahanavami season, everything here sells a fifth dearer!', 'The coast is thick with permits. Listen before you load.'],
    services: ['trade'],
  },
  khwaja_mir_hasan: {
    name: 'Khwaja Behruz of Hormuz', title: 'Banker',
    greetings: ['Peace upon your ledger, friend.', 'My paper fills your cart today, but it grows at night.', 'Clear your debts before the court or the ship asks.'],
    services: ['hundi', 'trade'],
  },
  lim_wei_chen: {
    name: 'Master Tan Boon-Huat', title: 'Porcelain factor of Malacca',
    greetings: ['Tap the bowl, not the seller.', 'Nobles at Pan Supari pay double for my blue-and-white.', 'Kings fall; good bowls hold their price.'],
    services: ['trade'],
  },
  nayaka_venkatarama: {
    name: 'Dalavayi Tirumala Nayaka', title: 'Master of the royal stables',
    greetings: ['The horse dealers sit north, past Bhima’s Gate.', 'Bring me sound Arab horses, and the crown will pay.', 'The frontier stirs. Be quick with what you own.'],
    services: ['trade'],
  },
  ramaswamy_road_crier: {
    name: 'Singappa the Bell-Crier', title: 'Scout of the southern road',
    greetings: ['Kamalapura feeds the city; Vitthala pays for houses!', 'Never cross a toll gate with an empty cart!', 'The road south to Chandragiri stands ready, should the walls break.'],
    services: ['trade'],
  },
  duarte_vaz: {
    name: 'Dom Gaspar de Noronha', title: 'Horse factor from Goa',
    greetings: ['Warhorses are not for pedlars, amigo. Earn a name first.', 'Eighteen left Hormuz, fifteen arrived. Shall we discuss the fifteen?', 'When crowns set prices, the bargaining is over.'],
    services: ['trade'],
  },
  marco_aniello_ferraro: {
    name: 'Messer Lorenzo Carafa', title: 'Spice merchant of Venice and Naples',
    greetings: ['First your name, amico, then we haggle!', 'You have an eye. One day I sail home, perhaps with a partner.', `My ship waits until Day ${C.voyageTo}. Come and see my quiet mountain!`],
    services: ['voyage', 'trade'],
  },
  malla_coracle_ferryman: {
    name: 'Honna of the Coracle', title: 'River boatman',
    greetings: ['Anegundi was old before any Raya; mind the boulders.', 'The river takes its fee, and twice over in the monsoon.', 'The northern bank has gone strangely quiet.'],
    services: ['trade'],
  },
  chinnadevi_veena: {
    name: 'Ranganayaki of the Veena', title: 'Virtuoso of Soolai',
    greetings: ['Listen at dawn: three whispers in four come true.', 'Nobles linger here for music and gems.', 'When lords trade cloth for diamonds, they are packing.'],
    services: ['trade'],
  },
  nagappa_assayer: {
    name: 'Kallappa of Vajrakarur', title: 'Diamond grader',
    greetings: ['Breathe on it: glass keeps your breath, diamond gives it back.', 'Gems are cheapest here, for anyone with ★20.', 'You cannot eat a diamond, but you can run with one.'],
    services: ['trade'],
  },
};

// ---------- the story: twenty levels, one headline and one sentence each ----------

export let PATH_INFO: Record<Path, { icon: string; name: string; epilogue: string }> = {
  council: { icon: '👑', name: 'Court', epilogue: 'In the temple lists, a patron’s name is still read aloud.' },
  voyage: { icon: '⛵', name: 'Voyage', epilogue: 'Somewhere in Napoli, a ledger still misspells your name.' },
  shadow: { icon: '🌙', name: 'Shadow', epilogue: 'On the night road, they still tell stories about you.' },
  survivor: { icon: '🐂', name: 'Open Road', epilogue: 'Your brass scales still balance, wherever you set them down.' },
};

export interface LevelText {
  title: string;
  /** one sentence, or one for each path the trader may be leaning to */
  beat: string | Record<Path, string>;
  /** the goal strip; counts are added from levelGoals() */
  task: string;
}
/** LEVEL_TEXT[n - 1] is level n. Acts begin at 1, 6, 13 and 18. */
export let LEVEL_TEXT: readonly LevelText[] = [
  { title: 'First Coin', task: '⚒ Work a shift', beat: 'Dawn at Virupaksha: follow the golden arrow to your first honest coin.' },
  { title: 'First Sack', task: '⚫ Buy 2 pepper', beat: 'Akkamma nods: carry pepper south, where it sells dear.' },
  { title: 'The South Road', task: '▲ Sell for a profit', beat: 'The south bar lifts, and the whole road smells of profit.' },
  { title: 'Canal Looms', task: 'Grow richer', beat: 'Weavers along Hiriya Canal now hail you by name.' },
  { title: 'First Crossroads', task: 'Grow richer', beat: 'A temple priest and a street broker both want your hand.' },
  { title: 'Hilltop Pilgrims', task: '🪔 Climb Hemakuta Hill', beat: 'Thirsty pilgrims climb Hemakuta, and nobody sells them garlands yet.' },
  { title: 'Royal Streets', task: '🥁 Enter Pan Supari', beat: 'Drums roll from the Mahanavami Dibba: the royal city is open.' },
  { title: 'The Guild Doors', task: '🚪 Enter the Guild Hall', beat: 'Akkamma swings the great doors wide: carts, helpers, contracts.' },
  { title: 'Soolai Gems', task: 'Grow richer', beat: 'Ranganayaki sings of diamonds, and of those who chase them.' },
  { title: 'Second Crossroads', task: 'Choose your friends', beat: 'A new Raya is crowned, and three strangers know your name.' },
  { title: 'The Sunka Gate', task: '🚧 Cross into Vitthala', beat: {
    council: 'The scribe’s seal makes Kempanna bow, then count your coin anyway.',
    voyage: 'Lorenzo waits beyond the gate with strong wine and a long map.',
    shadow: 'Your map marks a night road that Kempanna’s guards pretend not to see.',
    survivor: 'Beyond Kempanna’s gate, half the world is shouting prices.',
  } },
  { title: 'Foreign Wares', task: '🏺 Buy porcelain or a horse', beat: 'Ming bowls, Arab horses, singing stones: the sea has come to Hampi.' },
  { title: 'A Bigger Cart', task: 'Grow richer', beat: {
    council: 'Temple clerks now borrow your weights as the honest measure.',
    voyage: 'Lorenzo writes your name in his ledger: misspelt, but underlined.',
    shadow: 'After dusk, men without names bow to you.',
    survivor: 'Your cart now creaks louder than the temple bells.',
  } },
  { title: 'The Golden Age', task: 'Grow richer', beat: 'Krishnadevaraya builds canals, and the Bellary Syndicate buys up every barge.' },
  { title: 'The Emperor’s Eyes', task: 'Grow richer', beat: {
    council: 'Peddana asks how your name would sit in a royal verse.',
    voyage: 'Lorenzo taps his map where a quiet mountain overlooks a bay.',
    shadow: 'The Raya’s spies count your carts, and come up one short.',
    survivor: 'An old bullock-driver shows you the quiet road to Chandragiri.',
  } },
  { title: 'Mahanavami Fever', task: 'Grow richer', beat: 'Lamps, elephants, silver: all season long the royal city overpays.' },
  { title: 'The Eight Seats', task: 'Grow richer', beat: 'Seven seats are filled, and the Bellary Syndicate already eyes the eighth.' },
  { title: 'The Imperial Court', task: `👑 Pan Supari on Day ${C.courtDay}`, beat: {
    council: 'One seat stands empty, and the whole court is looking at you.',
    voyage: 'The court calls your name, but your eyes keep finding the river.',
    shadow: 'Come before the throne with clean hands, or do not come.',
    survivor: 'The drums summon every honest merchant to the throne.',
  } },
  { title: 'Lorenzo’s Ship', task: `⛵ Find Lorenzo by Day ${C.voyageTo}`, beat: {
    council: 'The poets have moved on, but Lorenzo’s ship has not.',
    voyage: 'The ship is loaded, and one berth carries your misspelt name.',
    shadow: 'The Goan Horse Cartel owns the harbour, and a ship asks fewer questions.',
    survivor: 'One ship leaves before the storm, and it has room.',
  } },
  { title: 'Twilight of Hampi', task: `🐂 Hold on until Day ${C.days}`, beat: {
    council: 'The poets have fled; only your ledgers still speak for Hampi.',
    voyage: 'The last sail is gone, and the Goan Horse Cartel sells to both armies.',
    shadow: 'No guards are left to dodge, only smoke over Talikota.',
    survivor: 'Smoke climbs over Talikota, but your oxen already face south.',
  } },
];
export const levelBeat = (s: Pick<SimState, 'level' | 'choices'>) => {
  const { beat } = LEVEL_TEXT[s.level - 1]!;
  return typeof beat === 'string' ? beat : beat[pathOf(s)];
};

export let CHOICE_TEXT: Record<ChoiceId, { icon: string; label: string; echo: string }> = {
  patron: { icon: '🪔', label: 'Patron’s Oath', echo: 'Your name is chalked beside the lamp.' },
  hustler: { icon: '🎲', label: 'Street Hustler', echo: 'The broker grins, and the guards notice.' },
  scribe: { icon: '🪶', label: 'Scribe’s Seal', echo: 'A palace clerk learns to spell your name.' },
  letter: { icon: '✉', label: 'Venetian Letter', echo: 'Lorenzo kisses both your cheeks.' },
  nightmap: { icon: '🗺', label: 'Smuggler’s Map', echo: 'The night road is safer for you now.' },
  waterworks: { icon: '💧', label: 'Sponsor a Canal', echo: 'Water reaches forty new fields.' },
  corner: { icon: '🐪', label: 'Corner a Caravan', echo: 'Nobody else eats pepper this week.' },
  syndicate: { icon: '⚓', label: 'Sailors’ Syndicate', echo: 'Twelve captains now drink to you.' },
  oath: { icon: '👑', label: 'Swear to the Raya', echo: 'Your old sins are struck from the book.' },
  berth: { icon: '⛵', label: 'Buy a Berth', echo: 'Lorenzo hangs your hammock himself.' },
  nightking: { icon: '🌙', label: 'Rule the Night Road', echo: 'The court will not seat you now.' },
  oxen: { icon: '🐂', label: 'Ready the Oxen', echo: 'Whatever falls, your house will travel.' },
};
export const choiceGains = (id: ChoiceId) => gains(CHOICES[id] as ChoiceDef);

const GOAL_ICON: Record<Tally | 'wonders', string> = { worth: ICON.worth, maryada: ICON.maryada, worked: '', bought: '', sales: '', wonders: '📖 ' };
const goalCount = (g: Goal) => (g.id in GOAL_ICON ? `${GOAL_ICON[g.id as Tally | 'wonders']}${Math.min(g.have, g.need)}/${g.need}` : '');
/** "💰98/140 · ★12/18": every counted way to finish this level. */
export const goalText = (s: SimState) => levelGoals(s).map(goalCount).filter(Boolean).join(' · ');

export const LOCK_LEVEL: Record<DistrictLock, number> = {
  krishna_locked: OPENS_AT.krishna_bazaar, city_locked: OPENS_AT.pan_supari, kamalapura_locked: OPENS_AT.kamalapura,
  vitthala_locked: OPENS_AT.vitthala_bazaar, anegundi_locked: OPENS_AT.anegundi,
};
export const isLock = (reason: string): reason is DistrictLock => reason in LOCK_LEVEL;
export const lockText = (lock: DistrictLock) => t('🔒 Level {0}', LOCK_LEVEL[lock]);
const FEATURE_CHIP = { cart: '🛒 Carts', hire: '🤝 Helpers', stands: '🧺 Stands', contracts: '📜 Contracts', credit: '🏦 Loans', auctions: '🔨 Auctions' } as const satisfies Partial<Record<Feature, string>>;
/** What a new level brings, as chips on its card. Derived from the sim's own tables. */
export const levelOpens = (level: number): string[] => level === 1 ? [] : [
  ...DISTRICT_IDS.filter((d) => OPENS_AT[d] === level).map((d) => `🔓 ${DISTRICT_NAME[d].split(' &')[0]}`),
  ...GOODS.filter((g) => GOOD[g].level === level).map((g) => `${GOOD_INFO[g].icon} ${GOOD_INFO[g].name}`),
  ...(Object.keys(FEATURE_CHIP) as (keyof typeof FEATURE_CHIP)[]).filter((f) => FEATURE[f] === level).map((f) => t(FEATURE_CHIP[f])),
  ...(HOMES.canal.level === level ? [t('🏠 Homes')] : []),
];

export let ENDING_TEXT: Record<Ending, { badge: string; title: string; story: string; rich?: string; history: string }> = {
  banished: {
    badge: 'ENDING 1 OF 4 · RUIN', title: 'Beyond the Granite Walls',
    story: 'Kempanna drops the bar behind you, and no guild knows your name.',
    history: 'Guilds such as the Ayyavole could blacklist a trader, and Sunka toll-farmers were harsh. A ruined merchant had no safety net.',
  },
  chandragiri: {
    badge: 'ENDING 2 OF 4 · EXILE', title: 'The Road South to Chandragiri',
    story: 'You join the long column south, brass scales wrapped in your shawl.',
    rich: 'Your oxen carry a whole household safely south to Chandragiri.',
    history: 'After the Battle of Talikota (23 January 1565) the court left Vijayanagara for Penukonda, and later Chandragiri. In 1567 Cesare Federici found the great bazaars standing silent.',
  },
  vesuvius: {
    badge: 'ENDING 3 OF 4 · THE VOYAGE', title: 'The Mountain Across the Sea',
    story: 'You climb Lorenzo’s quiet mountain for the view, and the mountain coughs.',
    history: 'Vesuvius buried Pompeii in AD 79 and erupted again in 1631. Between them, in September 1538, Monte Nuovo rose overnight across the Bay of Naples. In 1748 the diggers at Pompeii found no Vijayanagara gold, as far as they admitted.',
  },
  council: {
    badge: 'ENDING 4 OF 4 · GLORY', title: 'The Eighth Elephant',
    story: 'Peddana sings your fair weights, and the Raya offers the eighth seat.',
    history: 'Krishnadevaraya’s Ashtadiggajas, the “eight elephants” of his court, were Telugu poets, Allasani Peddana among them. In the Amuktamalyada he urged kings to improve harbours and welcome foreign merchants.',
  },
  chronicler: {
    badge: 'STORY MODE · HERITAGE COMPLETE', title: 'Imperial Chronicler',
    story: 'Seventeen places, one chronicle, and now the stones of Hampi speak through you.',
    history: 'What you read came from inscriptions, excavations, and the travellers Conti, Razzak, Paes and Nuniz. The traders, prices and council are our invention. The stones are real: Hampi has been a World Heritage Site since 1986.',
  },
};

/** The ending's one line of legacy: the house, the stands, the seasons lived through, and the road taken. */
export function legacyLine(s: SimState): string {
  const seasons = SEASONS.slice(0, SEASONS.indexOf(seasonOf(s.day)) + 1).map((id) => SEASON_INFO[id].icon).join('');
  const path = PATH_INFO[pathOf(s)];
  return `🏠 ${HOME_INFO[s.home].name} · 🧺 ${Object.keys(s.stands).length} · ${seasons} · ${path.icon} ${path.name}`;
}

export let INSIGHT_TEXT: Record<InsightId, { title: string; lesson: string; modern: string }> = {
  time_for_money: { title: 'Time for Money', lesson: 'A wage is certain, but a day has only four watches.', modern: 'salaries are steady; savings put to work can grow.' },
  employer_risk: { title: 'Employer’s Risk', lesson: 'Your worker is paid on slow days too, and you are not.', modern: 'payroll is owed whether or not customers come.' },
  spatial_arbitrage: { title: 'Spatial Arbitrage', lesson: 'The pepper did not change; the place did.', modern: 'supply chains earn by closing gaps between places.' },
  liquidity_vs_solvency: { title: 'Liquidity vs. Solvency', lesson: 'You are rich in cargo and cannot pay for dinner.', modern: 'profitable firms still fail when the cash runs out.' },
  leverage_spiral: { title: 'Leverage', lesson: 'The loan grew while you slept.', modern: 'interest multiplies good luck and bad alike.' },
  comparative_advantage: { title: 'Opportunity Cost', lesson: 'Every load of betel is a load of cloth you left behind.', modern: 'the true price of anything is the next best thing.' },
  monopoly_preemption: { title: 'State Pre-emption', lesson: 'One buyer, and he owns the army.', modern: 'a price is only free when someone else may bid.' },
  carrying_cost: { title: 'Carrying Cost', lesson: 'Stock is not savings: betel rots and horses eat.', modern: 'warehouses, waste and delay all cost money.' },
  asymmetric_information: { title: 'Asymmetric Information', lesson: 'Someone knew that ship was not coming.', modern: 'ask who profits when you believe a rumour.' },
  fixed_overhead: { title: 'Fixed Overhead', lesson: 'The rent comes whether or not the pilgrims do.', modern: 'a busy shop still fails when rent eats the margin.' },
  sealed_bid: { title: 'Sealed Bidding', lesson: 'A good name is worth coin in a sealed envelope.', modern: 'contracts go to trust as well as to price.' },
  winners_curse: { title: 'The Winner’s Curse', lesson: 'Whoever wins an auction has guessed the highest, and often too high.', modern: 'set your limit before the bidding starts.' },
  social_capital: { title: 'Social Capital', lesson: 'No coin opened the gem guild; kept promises did.', modern: 'a good credit record opens doors that cash cannot.' },
};

export let DEED_TEXT: Record<DeedId, string> = {
  lamps: '🪔 Light a lamp', scribe: '🪶 Keep accounts', water: '💧 Pay a water-carrier', sluice: '🧮 Count tolls',
  errand: '📜 Run an errand', groom: '🐘 Groom elephants', translate: '🗣 Interpret', guide: '🚶 Guide pilgrims',
};
export const deedLabel = (id: DeedId) => `${DEED_TEXT[id]} · ${gains(DEEDS[id] as DeedDef)}`;

export let REFUSAL_TEXT: Record<string, string> = {
  ended: 'This tale is already told.',
  destitute: 'You have nothing left.',
  level_locked: 'Not yet.',
  already_hired: 'Already working for you.',
  not_hired: 'They do not work for you.',
  licence: 'They want a better name first.',
  vitthala_only: 'Sold only in Vitthala.',
  cash: 'Not enough 🪙.',
  capacity: 'Your 🎒 is full.',
  stock: 'None to sell.',
  not_adjacent: 'Too far for one walk.',
  no_watches: 'Day is done. Sleep [N].',
  toll: 'Not enough 🪙 for the toll. Sell something.',
  fare: 'Not enough 🪙 for the ferry. Sell something.',
  credit: 'No one will lend to you now.',
  max: 'No cart is grander than yours.',
  contract: 'Not possible now.',
  choice: 'That road has closed.',
  stand: 'No such bid to make here.',
  stand_owned: 'This stand is already yours.',
  stand_tried: 'One bid a day. Try again tomorrow.',
  pledge: 'You pledged fair prices to the guild.',
  deed_done: 'Done for today.',
  deed_away: 'You must be there.',
  home_owned: 'You live here already.',
  home_full: 'Too much in store. Sell some first.',
  chest_none: 'The loft has no chest. Rent a better home.',
  chest_horse: 'A warhorse will not go in a chest.',
  chest_full: 'The chest is full.',
  porter: 'No daylight left.',
  nightRun: 'No daylight left.',
  seat: 'The court is not ready for you.',
  voyage: 'The ship is not ready for you.',
  chronicle: 'Some places are still unread.',
};

// ---------- the same tables in Kannada ----------
const EN = {
  TIER_INFO, SEASON_INFO, GOOD_INFO, DISTRICT_NAME, SHORT_DISTRICT, STAND_NAME, STAND_KIND, RIVAL_LINE, CALLOUTS, PRICING_INFO, HOME_INFO, GOSSIP,
  EVENT_TEXT, FALSE_RUMOUR, NPC_PROFILES, PATH_INFO, LEVEL_TEXT, CHOICE_TEXT, ENDING_TEXT, INSIGHT_TEXT, DEED_TEXT, REFUSAL_TEXT,
};
export type TextTables = typeof EN;
onLang((kn) => {
  ({
    TIER_INFO, SEASON_INFO, GOOD_INFO, DISTRICT_NAME, SHORT_DISTRICT, STAND_NAME, STAND_KIND, RIVAL_LINE, CALLOUTS, PRICING_INFO, HOME_INFO, GOSSIP,
    EVENT_TEXT, FALSE_RUMOUR, NPC_PROFILES, PATH_INFO, LEVEL_TEXT, CHOICE_TEXT, ENDING_TEXT, INSIGHT_TEXT, DEED_TEXT, REFUSAL_TEXT,
  } = kn ? overlay(EN, kn) : EN);
});

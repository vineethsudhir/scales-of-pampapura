import { C, OPENS_AT } from '../sim/data.ts';
import type { DistrictId } from '../sim/data.ts';
import type { Ending } from '../sim/engine.ts';

/** How many ceremonial layers the city has earned. Tier 0 is the plain bazaar band. */
export type Grandeur = 0 | 1 | 2 | 3;

export interface MusicContext {
  mode: 'title' | 'play';
  district: DistrictId;
  watches: number;
  era: number;
  tier: Grandeur;
  ending: Ending | null;
  pinnedCue?: Cue | null;
}

/** 'a' = free-time alap, heard once on entry. A–D = four-bar sections, looped in the order given by `form`. */
export type Part = 'a' | 'A' | 'B' | 'C' | 'D';

/**
 * Each bar = one 8-beat Adi Tala cycle subdivided into 16 eighth-note slots.
 * Scale degrees start at 1 (Sa = D4, 293.66 Hz). '-' sustains, '.' rests.
 * `veena`, `flute` and `bass` are indexed by bar: A = 0–3, B = 4–7, C = 8–11, D = 12–15.
 */
interface Theme {
  bpm: number;
  scale: readonly number[];
  style: 'imperial' | 'bazaar' | 'silkroad' | 'salon' | 'nocturne';
  form: string;
  /** Parts in which the nagaswaram carries the lead / the kombu sounds its call */
  reed: string;
  horn: string;
  alap: readonly string[];
  /** Lead melody */
  veena: readonly string[];
  /** Bamboo Venu counter-melody / call-and-response */
  flute: Record<number, string>;
  /** Santoor arpeggio (degree per slot) */
  arp: readonly number[];
  /** Semitones above low D2, one per bar */
  bass: readonly number[];
}

// Authentic 16th-century Vijayanagara / Carnatic & Deccan Ragas (semitones above Sa = D)
const MOHANAM = [0, 2, 4, 7, 9];               // D E F# A B — warm, joyful, sunny pentatonic
const KALYANI = [0, 2, 4, 6, 7, 9, 11];        // D E F# G# A B C# — radiant royal Lydian
const MAYAMALAVAGOWLA = [0, 1, 4, 5, 7, 8, 11]; // D Eb F# G A Bb C# — Purandara Dasa's foundational raga & Deccan Hijaz bridge
const HAMSADHWANI = [0, 2, 4, 7, 11];          // D E F# A C# — sparkling, auspicious classical salon
const SHIVARANJANI = [0, 2, 3, 7, 9];          // D E F A B — tender, atmospheric twilight

export const themes = {
  // Title, Royal Centre and the Council ending: Kalyani procession led by nagaswaram, kombu and bheri
  imperial: {
    bpm: 72,
    scale: KALYANI,
    style: 'imperial',
    form: 'ABCD',
    reed: 'aABD',
    horn: 'aAD',
    arp: [1, 3, 5, 8, 5, 3, 4, 5, 1, 5, 7, 8, 6, 5, 3, 2],
    bass: [0, 2, 7, 7, 4, 9, 7, 0, 7, 2, 4, 0, 0, 9, 7, 0],
    alap: ['1--- ---- 2-3- 2---', '3-4- 5--- ---- ----'],
    veena: [
      '1--- --3- 5--- ----', '6--- 5-4- 5--- ----',
      '5--- 6-7- 8--- ----', '7-6- 5-4- 3--- 2---',
      '3--- 4-5- 6--- 7---', '8--- --7- 6-5- 4---',
      '5--- 4-3- 2--- 3---', '2-3- 2--- 1--- ----',
      '5-4- 3-4- 5--- ....', '6-5- 4-3- 4--- ....',
      '3-4- 5-6- 7--- 6-5-', '4-5- 3-2- 1--- ..55',
      '8--- --9- 8--- 7---', '6-7- 8-9- 8--- ----',
      '9-8- 7-6- 5-6- 7---', '8--- 5-3- 1--- ----',
    ],
    flute: {
      8: '.... .... 8--- 7-6-', 9: '.... .... 7-6- 5---',
      10: '.... .... 9--- 8-7-', 11: '.... 5-4- 3-2- 1---',
    },
  },

  // Hampi Bazaar: upbeat, sunny, hummable trading groove
  market: {
    bpm: 112,
    scale: MOHANAM,
    style: 'bazaar',
    form: 'ABCABD',
    reed: 'D',
    horn: 'D',
    arp: [1, 4, 3, 6, 1, 4, 5, 4, 2, 4, 3, 6, 4, 3, 2, 1],
    bass: [0, 7, 9, 7, 4, 7, 2, 0, 9, 0, 7, 2, 0, 9, 7, 0],
    alap: ['1-3- 4--- 5-4- 3---'],
    veena: [
      '3-4- 6-5- 4-3- 2-3-', '4--- 3-2- 1--- ..23',
      '3-4- 6-7- 6-5- 4-3-', '5-4- 3-2- 1--- ..34',
      '6--7 8-7- 6-5- 4-5-', '6-5- 4-3- 2--- ..34',
      '3-4- 6-5- 4-3- 2-3-', '4-3- 2-3- 1--- ....',
      '1--- 3-4- 5--- 4---', '6--- 5-4- 3--- ....',
      '4-5- 6-5- 4-3- 2---', '3--- 2-1- 2--- ..23',
      '6-7- 8--- 7-6- 5-6-', '7--- 6-5- 6--- ..56',
      '8-7- 6-5- 4-5- 6-5-', '4-3- 2-3- 1--- ....',
    ],
    flute: {
      1: '.... .... 6-5- 4-3-', 3: '.... .... 6-5- 4---',
      4: '6--- 8-7- 6--- 5-4-', 5: '6-7- 8-6- 5--- ....',
      7: '.... 6-5- 4-3- 1---',
      8: '8--- ---- 7-6- 5---', 9: '.... .... 6-7- 8---',
      10: '.... 8-7- 6--- 5---', 13: '.... .... 8--- 7---',
      15: '.... 6-5- 4-3- 1---',
    },
  },

  // Moorish Quarter: lively Silk-Road Mayamalavagowla dance
  exchange: {
    bpm: 116,
    scale: MAYAMALAVAGOWLA,
    style: 'silkroad',
    form: 'ABCABD',
    reed: 'D',
    horn: 'D',
    arp: [1, 5, 3, 5, 1, 5, 6, 5, 1, 4, 3, 2, 1, 5, 4, 3],
    bass: [0, 0, 7, 5, 8, 7, 1, 0, 7, 0, 0, 1, 0, 8, 5, 0],
    alap: ['1-2- 3--- 4-3- 2---'],
    veena: [
      '1-3- 4-5- 6-5- 4-3-', '4-3- 2-1- 5--- ..34',
      '5-6- 7-8- 6-5- 4-3-', '2-3- 4-2- 1--- ..34',
      '8--- 7-8- 6-5- 6-5-', '4-5- 6-4- 3-2- 1---',
      '1-3- 4-5- 6-5- 4-3-', '4-3- 2-3- 1--- ....',
      '5--- 6-5- 4-3- 4---', '3-4- 5--- 4-3- 2---',
      '1-2- 3-4- 5-6- 5---', '4-3- 2-3- 2--- ..23',
      '8-9- 8-7- 8--- 5---', '6-7- 8-7- 6-5- 4---',
      '5-6- 5-4- 3-4- 5-3-', '4-3- 2-1- 1--- ....',
    ],
    flute: {
      1: '.... .... 8-7- 6-5-', 4: '8--- 9-8- 7-6- 5---',
      5: '6-5- 4-3- 2-3- 4---', 7: '.... 5-4- 3-2- 1---',
      8: '8--- ---- 7-8- 9---', 10: '8-7- 6-5- 8--- 7---',
      13: '.... .... 8-7- 6---', 15: '.... 5-4- 3-2- 1---',
    },
  },

  // Soolai Bazaar: sparkling Hamsadhwani salon duet
  salon: {
    bpm: 96,
    scale: HAMSADHWANI,
    style: 'salon',
    form: 'ABCD',
    reed: 'D',
    horn: '',
    arp: [1, 2, 3, 4, 5, 4, 3, 2, 1, 3, 4, 6, 5, 4, 3, 2],
    bass: [0, 7, 0, 7, 4, 7, 2, 0, 7, 0, 7, 2, 4, 7, 7, 0],
    alap: ['1-2- 3-4- 6--- 5---'],
    veena: [
      '1-2- 3-4- 5-4- 3-2-', '3-4- 5-6- 4--- ....',
      '6-5- 4-3- 4-3- 2-1-', '2-3- 4-2- 1--- ..23',
      '4-5- 6-7- 6-5- 4-3-', '5-4- 3-2- 4--- ..34',
      '1-2- 3-4- 6-5- 4-3-', '4-3- 2-3- 1--- ....',
      '4--- 5-6- 5-4- 3---', '2-3- 4--- 3-2- 1---',
      '3-4- 5-4- 6--- 5-4-', '3-2- 3--- 2--- ..45',
      '6--- 7-8- 7-6- 5-4-', '5-6- 5-4- 3--- ..34',
      '4-5- 6-5- 4-3- 2-3-', '2--- 3-2- 1--- ....',
    ],
    flute: {
      1: '.... .... 6-5- 4-3-', 3: '.... .... 4-5- 6---',
      4: '6--- 7-6- 5--- 4---', 5: '6-5- 4-3- 2--- ....',
      7: '.... 5-4- 3-2- 1---',
      8: '.... .... 8-7- 6---', 10: '.... .... 8--- 7-6-',
      12: '8--- ---- 9-8- 7---', 15: '.... 5-4- 3-2- 1---',
    },
  },

  canal: {
    bpm: 102,
    scale: [0, 2, 4, 5, 7, 8, 10],
    style: 'salon',
    form: 'ABCD',
    reed: 'D',
    horn: '',
    arp: [1, 3, 5, 3, 2, 4, 6, 4, 3, 5, 7, 5, 4, 3, 2, 1],
    bass: [0, 5, 7, 0, 8, 7, 5, 0, 5, 0, 8, 7, 0, 5, 7, 0],
    alap: ['5--- 6-7- 6--- 5---'],
    veena: [
      '1--- ---- 3-4- 5---', '4--- 3-2- 1--- ....',
      '3--- 4-5- 6--- 5---', '4-3- 2--- 1--- ....',
      '5--- 6-7- 8--- ....', '7-6- 5--- 4--- ....',
      '3-4- 5--- 6-5- 4---', '3--- 2--- 1--- ....',
      '4--- .... 3--- ....', '2--- .... 1--- ....',
      '6--- 5-4- 3--- ....', '4-5- 6--- 5--- ....',
      '8--- 7-6- 5--- 6-7-', '8-7- 6-5- 4--- 3---',
      '5--- 6-5- 4-3- 2---', '3-2- 1--- ---- ....',
    ],
    flute: {
      0: '3-4- 5--- ---- 4-3-', 1: '.... 5-6- 7--- 6-5-',
      2: '8--- 7-6- 5--- ....', 3: '.... 4-3- 2--- 1---',
      4: '.... .... 8--- 7-6-', 5: '5--- 4-3- 2--- 3-4-',
      7: '.... 5-6- 7--- 8---', 8: '8--- 7-6- 5--- 4-3-',
      9: '5--- 4-3- 2--- 1---', 10: '.... 5-6- 7--- 6-5-',
      11: '8--- ---- 7-6- 5---', 13: '.... .... 5--- 4-3-',
      15: '.... 4-3- 2--- 1---',
    },
  },

  // Bilahari climbs without Ma or Ni, then descends through both.
  vitthala: {
    bpm: 108,
    scale: [0, 2, 4, 5, 7, 9, 11],
    style: 'bazaar',
    form: 'ABCAD',
    reed: 'BD',
    horn: 'D',
    arp: [1, 3, 5, 6, 8, 7, 6, 5, 4, 3, 2, 1, 3, 5, 3, 2],
    bass: [0, 7, 9, 0, 7, 9, 7, 0, 4, 7, 9, 7, 0, 9, 7, 0],
    alap: ['1-23 5-6- 8--- 7-6-'],
    veena: [
      '1-23 5--- 5-6- 8---', '8-76 5-4- 3--- ..23',
      '5-56 8-9- 8-7- 6-5-', '4-3- 2-3- 1--- ..23',
      '5--- 6-8- 9--- 8-7-', '6-5- 4-3- 5--- ..56',
      '8-76 5-6- 8--- 7-6-', '5-4- 3-2- 1--- ....',
      '3--- 5--- .... 3-5-', '6--- 8--- .... 6-8-',
      '9-8- 7-6- 5-4- 3---', '2-3- 5-6- 5--- ..56',
      '8-98 7-6- 5-6- 8---', '9--- 8-7- 6-5- 4-3-',
      '1-23 5-68 7-6- 5---', '4-3- 2-3- 1--- ....',
    ],
    flute: {
      1: '.... .... 5-6- 8---', 3: '.... 5-4- 3-2- 1---',
      5: '8--- 7-6- 5--- ....', 8: '.... 3-5- 6--- 5-4-',
      9: '.... 5-6- 8--- 7-6-', 10: '5--- 4-3- 2--- 1---',
      13: '.... .... 8-7- 6---', 15: '.... 5-4- 3-2- 1---',
    },
  },

  pillars: {
    bpm: 88,
    scale: [0, 2, 4, 5, 7, 9, 11],
    style: 'nocturne',
    form: 'ABCD',
    reed: '',
    horn: '',
    arp: [1, 2, 3, 4, 5, 6, 7, 8, 8, 7, 6, 5, 4, 3, 2, 1],
    bass: [0, 7, 5, 0, 4, 9, 7, 0, 5, 0, 7, 0, 0, 9, 7, 0],
    alap: ['1--- 3--- 5--- 8---'],
    veena: [
      '1--- .... 5--- ....', '3--- .... 7-6- 5---',
      '4--- 5-6- .... 4-3-', '2--- .... 1--- ....',
      '3-4- 5--- 6--- 7---', '8--- .... 7-6- 5---',
      '5-4- 3-4- 5--- ....', '3--- 2--- 1--- ....',
      '.... 4-3- .... 2-1-', '.... 3-4- .... 5-6-',
      '.... 7-8- .... 9-8-', '7-6- 5-4- 3--- ....',
      '8--- ---- 7--- 6---', '5--- 6-7- 8--- ....',
      '8-7- 6-5- 4-3- 2---', '1--- 5--- 1--- ----',
    ],
    flute: {},
  },

  // Dusk / Night & Era III: tender Shivaranjani flute nocturne. Never takes ceremonial layers.
  dusk: {
    bpm: 78,
    scale: SHIVARANJANI,
    style: 'nocturne',
    form: 'ABCD',
    reed: '',
    horn: '',
    arp: [1, 4, 3, 4, 6, 4, 3, 2, 1, 4, 5, 4, 3, 2, 1, 4],
    bass: [0, 0, 3, 7, 9, 7, 3, 0, 0, 7, 9, 0, 9, 7, 3, 0],
    alap: ['3--- 2--- 4-3- 2---'],
    veena: [
      '1--- 3-4- 5--- 4-3-', '2--- 3-2- 1--- ....',
      '1--- 3-4- 6--- 5-4-', '3--- 2-1- 1--- ....',
      '4--- 5-6- 5--- 4-3-', '4-3- 2--- 3--- 2---',
      '1--- 3-4- 5-4- 3-2-', '2--- 1--- 1--- ....',
      '3--- 2-1- 2--- ....', '4--- 3-2- 3--- ....',
      '5--- 6-5- 4--- 3-2-', '3--- 2--- 1--- ....',
      '6--- 5-4- 5--- 4---', '3-4- 5--- 4--- ....',
      '4--- 3-2- 3--- 2-1-', '2--- 1--- ---- ....',
    ],
    flute: {
      0: '.... .... 6--- 5-4-', 1: '3--- 4-3- 2--- ....',
      2: '.... .... 7-6- 5---', 3: '4-3- 2--- 1--- ....',
      4: '6--- 7-6- 5--- 4---', 5: '5-4- 3--- 2--- ....',
      7: '.... 4-3- 2--- 1---',
      8: '.... .... 8--- 7-6-', 9: '.... .... 7-6- 5---',
      10: '8--- 7-6- 5--- 4---', 12: '8--- ---- 7-8- 7-6-',
      13: '.... .... 6-5- 4---', 14: '6--- 5-4- 5--- 4---',
      15: '.... 4-3- 2--- 1---',
    },
  },
} satisfies Record<string, Theme>;

export type Cue = keyof typeof themes;

export const TRACK_LIST: readonly { id: Cue; title: string; raga: string; place: string }[] = [
  { id: 'market', title: 'Morning Trade', raga: 'Mohanam', place: 'Hampi Bazaar' },
  { id: 'canal', title: 'Water in the Furrows', raga: 'Charukesi', place: 'Krishna Canal Farms' },
  { id: 'imperial', title: 'Royal Procession', raga: 'Kalyani', place: 'Royal Centre' },
  { id: 'exchange', title: 'Caravan Dance', raga: 'Mayamalavagowla', place: 'Moorish Quarter' },
  { id: 'vitthala', title: 'River Festival', raga: 'Bilahari', place: 'Vitthala International Bazaar' },
  { id: 'salon', title: 'Silk and Song', raga: 'Hamsadhwani', place: 'Soolai Bazaar' },
  { id: 'pillars', title: 'Seven Stones', raga: 'Shankarabharanam', place: 'Musical Pillars Hall' },
  { id: 'dusk', title: 'Last Watch', raga: 'Shivaranjani', place: 'Pampapura at dusk' },
];

export function selectCue({ mode, district, watches, era, ending, pinnedCue }: MusicContext): Cue {
  if (mode === 'title' || ending === 'council' || ending === 'chronicler') return 'imperial';
  if (pinnedCue && Object.hasOwn(themes, pinnedCue)) return pinnedCue;
  if (watches <= 1 || era === 3) return 'dusk';
  if (district === 'pan_supari') return 'imperial';
  if (district === 'krishna_bazaar' || district === 'anegundi') return 'canal'; // waterside: the canal, and the coracle river
  if (district === 'vitthala_bazaar') return 'vitthala';
  if (district === 'moorish_quarter') return 'exchange';
  if (district === 'soolai_bazaar') return 'salon';
  return 'market';
}

/** Tiers 0–2 follow the roads as they open; tier 3 is a merchant ready for the voyage ending. */
export function grandeurTier(level: number, worth: number, maryada: number): Grandeur {
  if (level < OPENS_AT.pan_supari) return level < OPENS_AT.krishna_bazaar ? 0 : 1;
  return level >= OPENS_AT.vitthala_bazaar && worth >= C.voyageWorth && maryada >= C.voyageMaryada ? 3 : 2;
}

export type Layer = 'reed' | 'bheri' | 'horn';
/** Ceremonial layers sounding over the basic band. The imperial cue always has all of them. */
export function layers(cue: Cue, part: Part, tier: Grandeur): Layer[] {
  const { reed, horn, style } = themes[cue];
  const power = style === 'imperial' ? 3 : tier;
  const out: Layer[] = [];
  if (power >= 1 && reed.includes(part)) out.push('reed');
  if (power >= 2 && part !== 'a' && style !== 'nocturne') out.push('bheri');
  if (power >= 3 && horn.includes(part)) out.push('horn');
  return out;
}

/** Length of one full pass of the form, without the alap. */
export const loopSeconds = (cue: Cue) => (themes[cue].form.length * 64 * 30) / themes[cue].bpm;

type Voice = 'reed' | 'horn' | 'bheri' | 'bell';
export type StingerId = 'stageUp' | 'gateCross' | 'barLift' | 'endingGood' | 'endingBad';
/** [voice, start s, semitones above D4, length s, level] */
export const STINGERS: Record<StingerId, readonly (readonly [Voice, number, number, number, number])[]> = {
  stageUp: [
    ['bheri', 0, 0, 1, 0.26], ['horn', 0, -12, 0.36, 0.07], ['horn', 0.36, -5, 0.3, 0.07],
    ['bheri', 0.66, 0, 1, 0.3], ['horn', 0.66, 0, 1.5, 0.08],
    ['reed', 0.7, 7, 0.22, 0.07], ['reed', 0.92, 11, 0.22, 0.07], ['reed', 1.14, 12, 1.2, 0.08], ['bell', 1.14, 12, 1, 0.04],
  ],
  // Paying the toll and passing a city gate: as present as stageUp, but shorter
  gateCross: [
    ['bheri', 0, 0, 1, 0.3], ['horn', 0.04, -5, 0.3, 0.1], ['horn', 0.34, 0, 0.9, 0.11], ['bheri', 0.34, 0, 1, 0.24],
    ['reed', 0.38, 7, 0.2, 0.08], ['reed', 0.58, 12, 0.9, 0.09], ['bell', 0.58, 12, 1, 0.05],
  ],
  // A guard's kombu call as he lifts a barrier that has just opened: Sa, Pa, high Sa
  barLift: [
    ['bheri', 0, 0, 0.8, 0.2], ['horn', 0.05, -12, 0.28, 0.1], ['horn', 0.33, -5, 0.28, 0.1], ['horn', 0.61, 0, 0.8, 0.11],
  ],
  endingGood: [
    ['bheri', 0, 0, 1, 0.28], ['horn', 0, -12, 0.7, 0.07], ['horn', 0.7, -5, 0.5, 0.07],
    ['bheri', 1.2, 0, 1, 0.3], ['horn', 1.2, 0, 2.8, 0.08], ['horn', 1.2, -5, 2.8, 0.05],
    ['reed', 1.3, 4, 0.3, 0.07], ['reed', 1.6, 6, 0.3, 0.07], ['reed', 1.9, 7, 0.3, 0.07], ['reed', 2.2, 11, 0.4, 0.08],
    ['reed', 2.6, 12, 1.9, 0.09], ['bell', 2.6, 12, 1, 0.05], ['bheri', 2.6, 0, 1, 0.3], ['bheri', 3.4, 0, 1, 0.16],
  ],
  endingBad: [
    ['bheri', 0, 0, 1, 0.24], ['reed', 0.1, 7, 1, 0.06], ['reed', 1.1, 3, 0.8, 0.06],
    ['bheri', 1.5, 0, 1, 0.18], ['reed', 1.9, 2, 0.8, 0.055], ['reed', 2.7, 0, 1.7, 0.05], ['bheri', 3, 0, 1, 0.12],
  ],
};

// Warm acoustic D-Sa tuning (D4 = 293.66 Hz; Tanpura & bass sit cleanly below in D2/D3/A3!)
const SA = 293.6648;
/** Nagaswaram: wooden body, nasal double-reed peak, bright bell edge [Hz, Q, gain] */
const REED_FORMANTS = [[820, 1.1, 0.9], [1550, 3.8, 1.35], [2900, 5, 0.52]] as const;
/** Plucked-string partials 1..10: strong 2nd–5th harmonics give a veena its hollow jackwood body */
const STRING_PARTIALS = [0, 1, 0.82, 0.62, 0.5, 0.4, 0.2, 0.24, 0.12, 0.1, 0.06];
/** Kampita: four swells toward the upper neighbour, in cents, fading in and out */
const KAMPITA = Float32Array.from({ length: 64 }, (_, i) => {
  const u = i / 63;
  return 19 * (1 - Math.cos(u * Math.PI * 8)) * Math.sin(u * Math.PI);
});

interface Note { degree: number; length: number; prev: number }
/** Note starting on this slot, with its sustain length and the degree before it (or itself) for slides. */
function noteAt(line: string, beat: number): Note | null {
  const notes = line.replaceAll(' ', '');
  const degree = Number(notes[beat]) - 1;
  if (!(degree >= 0)) return null;
  let length = 1;
  while (notes[beat + length] === '-') length++;
  const before = notes.slice(0, beat).replace(/-+$/, '').at(-1);
  const prev = Number(before) - 1;
  return { degree, length, prev: length >= 2 && prev >= 0 && Math.abs(prev - degree) <= 2 ? prev : degree };
}

function buildCourtyardImpulse(ctx: BaseAudioContext): AudioBuffer {
  const seconds = 2.1;
  const len = Math.floor(ctx.sampleRate * seconds);
  const buf = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const data = buf.getChannelData(ch);
    let lp = 0;
    for (let i = 0; i < len; i++) {
      const t = i / ctx.sampleRate;
      const decay = Math.exp(-t * 2.5);
      const white = Math.random() * 2 - 1;
      // Warm stone-temple lowpass smoothing on reverb tail
      lp = lp * 0.68 + white * 0.32;
      data[i] = lp * decay * 0.5;
    }
    // Crisp early stone courtyard reflections
    for (const [ms, amp] of [[19, 0.28], [34, 0.2], [53, 0.14]] as const) {
      const idx = Math.floor(((ms + ch * 4) / 1000) * ctx.sampleRate);
      if (idx < len) data[idx] = (data[idx] ?? 0) + amp;
    }
  }
  return buf;
}

/** Procedural Vijayanagara score: every sound is synthesized live, there are no audio files. */
export class Music {
  private ctx: BaseAudioContext;
  private dryBus: GainNode;
  private reverb: ConvolverNode;
  /** Everything except stingers, so a stinger can duck it */
  private bed: GainNode;
  private duckUntil = 0;
  private ensemble: GainNode;
  private noiseBuf: AudioBuffer;
  private stringWave: PeriodicWave;
  private cue: Cue = 'imperial';
  private requested: Cue = 'imperial';
  private tier: Grandeur = 0;
  private requestedTier: Grandeur = 0;
  private night = false;
  /** Negative while the alap plays, then 0 .. form.length * 64 - 1 */
  private step = -16 * themes.imperial.alap.length;
  private droneStep = 0;
  private nextTime = 0;
  private timer?: ReturnType<typeof setInterval>;

  constructor(ctx: BaseAudioContext, output: AudioNode) {
    this.ctx = ctx;

    // Gentle bus compressor + warm tilt filter for cohesive, non-fatiguing game audio
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -16;
    comp.knee.value = 14;
    comp.ratio.value = 3;
    comp.attack.value = 0.015;
    comp.release.value = 0.22;

    const warmth = ctx.createBiquadFilter();
    warmth.type = 'lowpass';
    warmth.frequency.value = 6200;
    warmth.Q.value = 0.5;

    this.dryBus = this.gain(0.88, warmth);
    this.reverb = ctx.createConvolver();
    this.reverb.buffer = buildCourtyardImpulse(ctx);
    this.reverb.connect(this.gain(0.34, warmth));
    warmth.connect(comp).connect(output);

    this.bed = this.gain(1, this.dryBus);
    this.bed.connect(this.reverb);
    this.ensemble = this.gain(1, this.bed);

    this.stringWave = ctx.createPeriodicWave(new Float32Array(STRING_PARTIALS.length), new Float32Array(STRING_PARTIALS));

    // Reusable short noise buffer for pluck transients, flute breath, and percussion
    this.noiseBuf = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * 0.25), ctx.sampleRate);
    const data = this.noiseBuf.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  }

  updateContext(context: MusicContext) {
    this.requested = selectCue(context);
    this.requestedTier = context.tier;
    this.night = context.watches === 0 || context.era === 3;
  }

  start() {
    if (this.timer !== undefined) return;
    this.schedule();
    this.timer = setInterval(() => this.schedule(), 25);
  }

  stop() {
    clearInterval(this.timer);
    this.timer = undefined;
  }

  /** Plays a ceremonial flourish now, over a ducked score. */
  stinger(id: StingerId) {
    const t = this.ctx.currentTime + 0.03;
    const notes = STINGERS[id];
    const end = Math.max(...notes.map(([, at, , len]) => at + len));
    const duck = this.bed.gain;
    // A shorter overlapping call must not cut the first flourish's hold short.
    this.duckUntil = Math.max(this.duckUntil, t + end * 0.8);
    duck.cancelScheduledValues(t);
    duck.setTargetAtTime(0.22, t, 0.06);
    duck.setTargetAtTime(1, this.duckUntil, 0.5);
    const out = this.gain(1, this.dryBus);
    out.connect(this.reverb);
    for (const [voice, at, semi, len, level] of notes) {
      const hz = SA * 2 ** (semi / 12);
      if (voice === 'reed') this.playReed(t + at, hz, len, level, hz, out);
      else if (voice === 'horn') this.playHorn(t + at, hz, len, level, out);
      else if (voice === 'bell') this.playBell(t + at, hz, level, out);
      else this.playBheri(t + at, level, out);
    }
  }

  private schedule() {
    const now = this.ctx.currentTime;
    if (this.nextTime < now + 0.01) {
      if (now - this.nextTime > 2) this.droneStep = 0;
      this.nextTime = now + 0.03;
    }
    while (this.nextTime < now + 0.18) this.nextTime += this.playSlot(this.nextTime);
  }

  /** Schedules one eighth-note slot and returns how long it lasts. */
  private playSlot(t: number): number {
    // Smooth crossfade on beat boundaries when entering a new district or watch
    if (this.cue !== this.requested && this.step % 4 === 0) {
      this.ensemble.gain.setTargetAtTime(0.0001, t, 0.14);
      this.ensemble = this.gain(0.0001, this.bed);
      this.ensemble.gain.setTargetAtTime(1, t, 0.12);
      this.cue = this.requested;
      this.step = -16 * themes[this.cue].alap.length;
    }
    // Ceremonial layers join or leave only on a bar line
    if (this.step % 16 === 0) this.tier = this.requestedTier;

    const theme: Theme = themes[this.cue];
    const beat = ((this.step % 16) + 16) % 16;
    const alapBar = Math.floor(this.step / 16) + theme.alap.length;
    const free = this.step < 0;
    const part = (free ? 'a' : theme.form[this.step >> 6]) as Part;
    const inSection = (this.step >> 4) & 3;
    const bar = free ? 0 : 'ABCD'.indexOf(part) * 4 + inSection;
    // The alap breathes: slower than the pulse, lingering at the end of each phrase
    const slot = (30 / theme.bpm) * (free ? 1.15 + 0.45 * (beat / 15) ** 2 : 1);
    const on = layers(this.cue, part, this.tier);

    if (this.droneStep % 4 === 0) this.playTanpura(t, slot * 14, this.droneStep);
    this.droneStep = (this.droneStep + 1) % 16;

    this.playLead(theme, free ? theme.alap[alapBar]! : theme.veena[bar]!, beat, slot, t, on.includes('reed'));
    if (on.includes('horn') && (free ? alapBar : inSection) === 0) this.playHornCall(beat, slot, t);

    if (free) {
      if (theme.style === 'imperial' && alapBar === 0 && beat === 0) this.playBheri(t, 0.24);
      if (theme.style === 'imperial' && this.step >= -4) this.playRoll(beat, slot, t);
    } else {
      this.playBass(theme, bar, beat, slot, t);
      this.playSantoorArp(theme, part, beat, slot, t);
      const fluteLine = theme.flute[bar];
      if (fluteLine) this.playFluteLine(theme, fluteLine, beat, slot, t);
      this.playPercussion(theme, inSection, beat, t);
      if (on.includes('bheri')) {
        if (theme.style === 'imperial') {
          const stroke = { 0: 0.24, 6: 0.1, 8: 0.18, 14: 0.12 }[beat];
          if (stroke) this.playBheri(t, stroke);
        } else if (beat === 0 && inSection % 2 === 0) this.playBheri(t, 0.17);
        if (inSection === 3 && beat >= 12 && (theme.style === 'imperial' || this.tier === 3)) this.playRoll(beat, slot, t);
      }
    }

    this.step++;
    if (this.step >= theme.form.length * 64) this.step = 0;
    return slot;
  }

  private gain(value: number, to: AudioNode): GainNode {
    const g = this.ctx.createGain();
    g.gain.value = value;
    g.connect(to);
    return g;
  }

  private panned(pan: number): StereoPannerNode {
    const p = this.ctx.createStereoPanner();
    p.pan.value = pan;
    p.connect(this.ensemble);
    return p;
  }

  private degreeHz(scale: readonly number[], degreeZeroBased: number, octaveShift = 0): number {
    const oct = Math.floor(degreeZeroBased / scale.length) + octaveShift;
    const idx = ((degreeZeroBased % scale.length) + scale.length) % scale.length;
    return SA * 2 ** (oct + scale[idx]! / 12);
  }

  /** Jaru slide in from the previous swara, then kampita oscillation on held notes. */
  private bend(osc: OscillatorNode, t: number, hz: number, fromHz: number, dur: number) {
    osc.frequency.setValueAtTime(fromHz, t);
    if (fromHz !== hz) osc.frequency.exponentialRampToValueAtTime(hz, t + Math.min(0.1, dur * 0.3));
    if (dur >= 0.8) osc.detune.setValueCurveAtTime(KAMPITA, t + dur * 0.3, Math.min(1.1, dur * 0.6));
  }

  /** Plucked acoustic string (Veena / Oud / Santoor) with dynamic lowpass filter pluck & pick transient */
  private playPluck(
    t: number,
    hz: number,
    dur: number,
    gainLevel: number,
    pan: number,
    brightHz: number,
    warmHz: number,
    fromHz = hz,
    shimmer = false,
  ) {
    const out = this.panned(pan);
    const env = this.gain(0.0001, out);
    env.gain.setValueAtTime(0.0001, t);
    env.gain.linearRampToValueAtTime(gainLevel, t + 0.008);
    env.gain.exponentialRampToValueAtTime(gainLevel * 0.36, t + Math.min(0.24, dur * 0.45));
    env.gain.exponentialRampToValueAtTime(0.0001, t + dur);

    // Plucked string brightness envelope — bright attack settling into mellow wooden resonance!
    const filt = this.ctx.createBiquadFilter();
    filt.type = 'lowpass';
    filt.Q.value = shimmer ? 1.8 : 1.2;
    filt.frequency.setValueAtTime(brightHz, t);
    filt.frequency.exponentialRampToValueAtTime(Math.max(180, warmHz), t + Math.min(0.45, dur * 0.72));
    filt.connect(env);

    for (const [ratio, level] of shimmer ? [[1, 0.28], [2.002, 0.55]] as const : [[1, 0.6], [1.003, 0.45]] as const) {
      const osc = this.ctx.createOscillator();
      if (shimmer && ratio > 2) osc.type = 'triangle';
      else osc.setPeriodicWave(this.stringWave);
      this.bend(osc, t, hz * ratio, fromHz * ratio, shimmer ? 0 : dur);
      osc.connect(this.gain(level, filt));
      osc.start(t);
      osc.stop(t + dur + 0.02);
    }

    // Subtle wooden plectrum transient (soft attack so rapid plucks never crackle)
    this.noise(t, 'bandpass', Math.min(3600, hz * 3.5), 1.8, gainLevel * 0.045, 0.003, 0.014, out);
  }

  private noise(t: number, type: BiquadFilterType, hz: number, q: number, level: number, attack: number, dur: number, out: AudioNode) {
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    const filt = this.ctx.createBiquadFilter();
    filt.type = type;
    filt.frequency.value = hz;
    filt.Q.value = q;
    const env = this.gain(0.0001, out);
    env.gain.setValueAtTime(0.0001, t);
    env.gain.linearRampToValueAtTime(level, t + attack);
    env.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(filt).connect(env);
    src.start(t);
    src.stop(t + dur + 0.02);
  }

  /** Nagaswaram carries the lead when its layer is on, with the veena an octave below; otherwise veena / oud alone. */
  private playLead(theme: Theme, line: string, beat: number, slot: number, t: number, reed: boolean) {
    const note = noteAt(line, beat);
    if (!note) return;
    const { degree, length, prev } = note;
    const isSilk = theme.style === 'silkroad';
    const accent = beat % 4 === 0 ? 1.0 : 0.84;
    const oct = reed ? -1 : 0;
    if (reed) {
      this.playReed(t, this.degreeHz(theme.scale, degree), slot * length + 0.05,
        (theme.style === 'imperial' ? 0.085 : 0.05) * accent, this.degreeHz(theme.scale, prev));
    }
    this.playPluck(
      t,
      this.degreeHz(theme.scale, degree, oct),
      slot * length * (isSilk ? 0.92 : 1.15) + 0.16,
      (theme.style === 'nocturne' ? 0.085 : 0.115) * accent,
      -0.18,
      isSilk ? 3800 : 3100,
      isSilk ? 720 : 620,
      this.degreeHz(theme.scale, prev, oct),
    );
  }

  /** Nagaswaram: a pair of double reeds through three fixed formants */
  private playReed(t: number, hz: number, dur: number, level: number, fromHz = hz, out: AudioNode = this.ensemble) {
    const env = this.gain(0.0001, out);
    env.gain.setValueAtTime(0.0001, t);
    env.gain.linearRampToValueAtTime(level, t + 0.045);
    env.gain.linearRampToValueAtTime(level * 0.8, t + dur - Math.min(0.12, dur * 0.25));
    env.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.08);
    const inputs = REED_FORMANTS.map(([f, q, g]) => {
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = f;
      bp.Q.value = q;
      bp.connect(this.gain(g, env));
      return bp;
    });
    // Keep a stable pitch core as the quieter reed drifts in and out of phase.
    const second = this.ctx.createGain();
    second.gain.value = 0.65;
    for (const ratio of [1, 1.002]) {
      const osc = this.ctx.createOscillator();
      osc.type = 'sawtooth';
      this.bend(osc, t, hz * ratio, fromHz * ratio, dur);
      const source = ratio === 1 ? osc : osc.connect(second);
      for (const bp of inputs) source.connect(bp);
      osc.start(t);
      osc.stop(t + dur + 0.1);
    }
  }

  /** Kombu / tiruchinnam: brass that scoops up to pitch and brightens as it swells */
  private playHorn(t: number, hz: number, dur: number, level: number, out: AudioNode = this.ensemble) {
    const env = this.gain(0.0001, out);
    env.gain.setValueAtTime(0.0001, t);
    env.gain.linearRampToValueAtTime(level, t + 0.07);
    env.gain.linearRampToValueAtTime(level * 0.75, t + dur * 0.8);
    env.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.12);
    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.Q.value = 1.4;
    lp.frequency.setValueAtTime(hz * 1.5, t);
    lp.frequency.exponentialRampToValueAtTime(hz * 6.5, t + 0.12);
    lp.frequency.exponentialRampToValueAtTime(hz * 4, t + dur);
    lp.connect(env);
    for (const ratio of [0.997, 1, 1.004]) {
      const osc = this.ctx.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(hz * ratio * 0.95, t);
      osc.frequency.exponentialRampToValueAtTime(hz * ratio, t + 0.1);
      osc.connect(lp);
      osc.start(t);
      osc.stop(t + dur + 0.14);
    }
  }

  /** Sa – Pa – high Sa: only natural-horn harmonics, so the call fits every raga here */
  private playHornCall(beat: number, slot: number, t: number) {
    const call = { 0: [0.5, 3], 3: [0.75, 1], 4: [1, 7] }[beat];
    if (call) this.playHorn(t, SA * call[0]!, slot * call[1]!, 0.05);
  }

  /** Great processional bheri: clean tonal membrane harmonics (no harsh rattle on phone/laptop speakers). */
  private playBheri(t: number, level: number, out: AudioNode = this.ensemble) {
    this.hit(t, 'sine', 118, 68, 0.11, level * 0.85, 0.85, out);
    this.hit(t, 'sine', 196, 128, 0.075, level * 0.44, 0.38, out);
    this.hit(t, 'sine', 290, 210, 0.05, level * 0.24, 0.22, out);
    this.noise(t, 'lowpass', 320, 0.5, level * 0.12, 0.004, 0.022, out);
  }

  /** Nagara roll that swells cleanly into the next section */
  private playRoll(beat: number, slot: number, t: number) {
    for (const half of [0, 1]) {
      this.hit(t + (half * slot) / 2, 'sine', 185, 118, 0.045, 0.032 + 0.01 * ((beat - 12) * 2 + half), 0.18);
    }
  }

  /** Santoor accompaniment */
  private playSantoorArp(theme: Theme, part: Part, beat: number, slot: number, t: number) {
    if (theme === themes.pillars) {
      const offset = part === 'B' || part === 'D' ? 8 : 0;
      if (beat % 2 === 0) {
        const degree = theme.arp[offset + beat / 2]! - 1;
        this.playBell(t, this.degreeHz(theme.scale, degree), 0.068);
      }
      return;
    }
    if (beat % 2 === 1) {
      if (theme.style === 'nocturne') return;
      if (theme.style === 'bazaar' && part !== 'C' && part !== 'D' && beat !== 3 && beat !== 11) return;
      if (theme.style === 'imperial' && beat !== 7) return;
    }
    const deg = (theme.arp[beat] ?? 1) - 1;
    const lift = part === 'B' && theme !== themes.vitthala ? 1 : 0;
    const hz = this.degreeHz(theme.scale, deg + lift, -1);
    const level = theme.style === 'nocturne' ? 0.036 : 0.042;
    this.playPluck(t, hz, slot * 2.4 + 0.12, level, beat % 2 === 0 ? 0.24 : -0.24, 4200, 900, hz, true);
  }

  /** Warm grounded acoustic bass pulse */
  private playBass(theme: Theme, bar: number, beat: number, slot: number, t: number) {
    const { style } = theme;
    if (style === 'nocturne' && beat !== 0) return;
    if (!(beat === 0 || beat === 8 || (style === 'bazaar' && beat === 12) || (style === 'silkroad' && (beat === 6 || beat === 12)))) return;

    const rootHz = (SA / 4) * 2 ** (theme.bass[bar]! / 12); // D2 register (~73–123 Hz)
    const dur = slot * 3.2;
    const env = this.gain(0.0001, this.ensemble);
    env.gain.setValueAtTime(0.0001, t);
    env.gain.linearRampToValueAtTime(style === 'nocturne' ? 0.085 : 0.11, t + 0.015);
    env.gain.exponentialRampToValueAtTime(0.0001, t + dur);

    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(420, t);
    lp.frequency.exponentialRampToValueAtTime(160, t + 0.35);

    const osc = this.ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(beat === 8 ? rootHz * 1.5 : rootHz, t); // fifth bounce on beat 5!
    osc.connect(lp).connect(env);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  }

  /** Expressive Venu bamboo flute with breathy attack & smooth sine LFO vibrato */
  private playFluteLine(theme: Theme, line: string, beat: number, slot: number, t: number) {
    const note = noteAt(line, beat);
    if (!note) return;
    const hz = this.degreeHz(theme.scale, note.degree, 1); // Singing octave D5–A5 above the Veena!
    const dur = note.length * slot + 0.14;
    const level = theme === themes.canal || theme.style === 'nocturne' ? 0.072 : 0.056;

    const pan = this.panned(0.24);
    const env = this.gain(0.0001, pan);
    env.gain.setValueAtTime(0.0001, t);
    env.gain.linearRampToValueAtTime(level, t + 0.085);
    env.gain.linearRampToValueAtTime(level * 0.82, t + dur * 0.72);
    env.gain.exponentialRampToValueAtTime(0.0001, t + dur);

    const osc = this.ctx.createOscillator();
    const overtone = this.ctx.createOscillator();
    overtone.type = 'triangle';
    osc.frequency.setValueAtTime(hz * 0.985, t);
    osc.frequency.exponentialRampToValueAtTime(hz, t + 0.065);
    overtone.frequency.setValueAtTime(hz * 2, t);
    osc.connect(env);
    overtone.connect(this.gain(0.09, env));

    // Smooth real LFO vibrato fading in gracefully after note settles
    const lfo = this.ctx.createOscillator();
    const lfoGain = this.ctx.createGain();
    lfo.frequency.value = 5.1;
    lfoGain.gain.setValueAtTime(0, t);
    lfoGain.gain.linearRampToValueAtTime(hz * 0.006, t + Math.min(0.28, dur * 0.5));
    lfo.connect(lfoGain).connect(osc.frequency);

    for (const o of [osc, overtone, lfo]) {
      o.start(t);
      o.stop(t + dur + 0.03);
    }
    // Gentle bamboo breath chiff on attack
    this.noise(t, 'bandpass', hz * 1.9, 3.2, level * 0.16, 0.04, 0.14, pan);
  }

  /** Tanpura: Pa – Sa – Sa – low Sa, each pluck blooming upward through its harmonics (jivari) */
  private playTanpura(t: number, dur: number, beat: number) {
    const osc = this.ctx.createOscillator();
    osc.setPeriodicWave(this.stringWave);
    osc.frequency.setValueAtTime(SA * [0.75, 1, 1.002, 0.5][beat >> 2]!, t);

    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.Q.value = 5;
    lp.frequency.setValueAtTime(420, t);
    lp.frequency.exponentialRampToValueAtTime(1700, t + dur * 0.35);
    lp.frequency.exponentialRampToValueAtTime(420, t + dur);

    const env = this.gain(0.0001, this.bed);
    env.gain.setValueAtTime(0.0001, t);
    env.gain.linearRampToValueAtTime(0.016, t + 0.12);
    env.gain.exponentialRampToValueAtTime(0.0001, t + dur);

    osc.connect(lp).connect(env);
    osc.start(t);
    osc.stop(t + dur + 0.03);
  }

  /** Mridangam (bass thom + tuned nam), soft ghungroo shimmer & temple bell */
  private playPercussion(theme: Theme, inSection: number, beat: number, t: number) {
    if (theme.style === 'nocturne') {
      if (!this.night && beat === 0 && inSection % 2 === 0) this.playThom(t, 0.055);
      return;
    }
    const soft = theme.style === 'salon' || inSection === 3;
    const lv = soft ? 0.58 : 1.0;

    if ((beat === 0 || beat === 8 || (!soft && beat === 11)) && !(theme.style === 'imperial' && (beat === 0 || beat === 8))) {
      this.playThom(t, 0.095 * lv);
    }
    const namSlots = theme.style === 'silkroad' ? [3, 6, 10, 13, 14] : [2, 6, 10, 14];
    if (namSlots.includes(beat) || (!soft && beat === 15 && inSection === 1)) {
      this.hit(t, 'sine', 330, SA, 0.045, 0.052 * lv, 0.11);
    }
    if (beat % 4 === 2 && !soft) this.playTalam(t, 0.01 * lv);
    if (theme.style === 'imperial' && beat === 0 && inSection === 0) this.playBell(t, SA * 2, 0.034);
  }

  private playThom(t: number, level: number) {
    this.hit(t, 'sine', 142, 76, 0.09, level, 0.22);
  }

  /** Delicate bronze manjira/talam hand cymbals (pure metallic sines, zero static hiss) */
  private playTalam(t: number, level: number) {
    this.hit(t, 'sine', 2640, 2640, 0.008, level, 0.055);
    this.hit(t, 'sine', 4210, 4210, 0.008, level * 0.45, 0.042);
  }

  private playBell(t: number, hz: number, level: number, out: AudioNode = this.ensemble) {
    this.hit(t, 'sine', hz, hz, 0.01, level, 1.3, out);
    this.hit(t, 'sine', hz * 2.756, hz * 2.756, 0.01, level * 0.35, 0.75, out);
  }

  /** One struck tone: pitch falls from `from` to `to` in `drop` seconds, then rings out */
  private hit(t: number, type: OscillatorType, from: number, to: number, drop: number, level: number, decay: number, out: AudioNode = this.ensemble) {
    const env = this.gain(0.0001, out);
    env.gain.setValueAtTime(0.0001, t);
    env.gain.linearRampToValueAtTime(level, t + 0.005);
    env.gain.exponentialRampToValueAtTime(0.0001, t + decay);
    const osc = this.ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(from, t);
    osc.frequency.exponentialRampToValueAtTime(to, t + drop);
    osc.connect(env);
    osc.start(t);
    osc.stop(t + decay + 0.02);
  }
}

import type { DistrictId } from '../sim/data.ts';

export interface MusicContext {
  mode: 'title' | 'play';
  district: DistrictId;
  watches: number;
  era: number;
}

/**
 * Each bar = one 8-beat Adi Tala cycle subdivided into 16 eighth-note slots.
 * Scale degrees start at 1 (Sa = D4, 293.66 Hz). '-' sustains, '.' rests.
 * Structured in memorable 8-bar A – A' – B – A' phrasing for joyful looping.
 */
interface Theme {
  bpm: number;
  scale: number[];
  /** Primary plucked lead (Saraswati Veena / Oud) */
  veena: string[];
  /** Bamboo Venu flute counter-melody / call-and-response */
  flute: Record<number, string>;
  /** Shimmering Santoor / harp chordal arpeggio pattern (degrees per slot) */
  arp: readonly number[];
  /** Warm bass root pattern across the 8 bars (semitone offsets from low D2) */
  bassProgression: readonly number[];
  /** Style flavor */
  style: 'prelude' | 'bazaar' | 'royal' | 'silkroad' | 'salon' | 'nocturne';
}

// Authentic 16th-century Vijayanagara / Carnatic & Deccan Ragas (semitones above Sa = D)
const MOHANAM = [0, 2, 4, 7, 9];               // D E F# A B — warm, joyful, sunny pentatonic
const KALYANI = [0, 2, 4, 6, 7, 9, 11];        // D E F# G# A B C# — radiant royal Lydian
const MAYAMALAVAGOWLA = [0, 1, 4, 5, 7, 8, 11]; // D Eb F# G A Bb C# — Purandara Dasa's foundational raga & Deccan Hijaz bridge
const HAMSADHWANI = [0, 2, 4, 7, 11];          // D E F# A C# — sparkling, auspicious classical salon
const SHIVARANJANI = [0, 2, 3, 7, 9];          // D E F A B — tender, atmospheric twilight

export const themes = {
  // Title / Museum Scale Model: sunlit nostalgic Mohanam prelude
  table: {
    bpm: 84,
    scale: MOHANAM,
    style: 'prelude',
    arp: [1, 3, 4, 6, 4, 3, 2, 4, 1, 3, 5, 6, 5, 4, 3, 2],
    bassProgression: [0, 0, 7, 9, 5, 7, 0, 0],
    veena: [
      '1-2- 3--- 4-3- 2---', '3--- 4-5- 4--- ....',
      '1-2- 3--- 5-4- 3---', '2--- 3-2- 1--- ....',
      '4--- 5-6- 5--- 4-3-', '2-3- 4--- 3--- 2---',
      '1-2- 3--- 5-4- 3-2-', '3-2- 1--- 1--- ....',
    ],
    flute: {
      1: '.... .... 6--- 5-4-',
      3: '.... .... 4-3- 2-1-',
      4: '6--- 7-6- 5--- 4---',
      5: '5--- 6-5- 4--- ....',
      7: '.... 5-4- 3-2- 1---',
    },
  },

  // Hampi & Krishna Bazaars: upbeat, sunny, hummable Stardew-meets-Carnatic trading groove!
  market: {
    bpm: 112,
    scale: MOHANAM,
    style: 'bazaar',
    arp: [1, 4, 3, 6, 1, 4, 5, 4, 2, 4, 3, 6, 4, 3, 2, 1],
    bassProgression: [0, 7, 9, 7, 4, 7, 2, 0],
    veena: [
      '3-4- 6-5- 4-3- 2-3-', '4--- 3-2- 1--- ..23',
      '3-4- 6-7- 6-5- 4-3-', '5-4- 3-2- 1--- ..34',
      '6--7 8-7- 6-5- 4-5-', '6-5- 4-3- 2--- ..34',
      '3-4- 6-5- 4-3- 2-3-', '4-3- 2-3- 1--- ....',
    ],
    flute: {
      1: '.... .... 6-5- 4-3-',
      3: '.... .... 6-5- 4---',
      4: '6--- 8-7- 6--- 5-4-',
      5: '6-7- 8-6- 5--- ....',
      7: '.... 6-5- 4-3- 1---',
    },
  },

  // Pan Supari & Royal Centre: majestic, radiant Kalyani court theme!
  royal: {
    bpm: 100,
    scale: KALYANI,
    style: 'royal',
    arp: [1, 3, 5, 8, 5, 3, 4, 5, 1, 5, 7, 8, 6, 5, 3, 2],
    bassProgression: [0, 7, 2, 7, 4, 9, 7, 0],
    veena: [
      '1--- 3-5- 6-5- 4-3-', '5--- 6-7- 8--- ....',
      '8-7- 6-5- 4-5- 6-4-', '5--- 3-2- 1--- ..35',
      '6--- 7-8- 9-8- 7-6-', '7-6- 5-4- 5--- ..56',
      '5--- 6-5- 4-3- 2-3-', '5-4- 3-2- 1--- ....',
    ],
    flute: {
      1: '.... 5-6- 7-8- 9---',
      3: '.... .... 5-6- 8---',
      4: '8--- 9-8- 7-6- 5---',
      5: '6-7- 8-9- 8--- 7---',
      7: '.... 6-5- 3-2- 1---',
    },
  },

  // Moorish Quarter & Vitthala Bazaar: lively, exotic Silk-Road Mayamalavagowla dance!
  exchange: {
    bpm: 116,
    scale: MAYAMALAVAGOWLA,
    style: 'silkroad',
    arp: [1, 5, 3, 5, 1, 5, 6, 5, 1, 4, 3, 2, 1, 5, 4, 3],
    bassProgression: [0, 0, 7, 5, 8, 7, 1, 0],
    veena: [
      '1-3- 4-5- 6-5- 4-3-', '4-3- 2-1- 5--- ..34',
      '5-6- 7-8- 6-5- 4-3-', '2-3- 4-2- 1--- ..34',
      '8--- 7-8- 6-5- 6-5-', '4-5- 6-4- 3-2- 1---',
      '1-3- 4-5- 6-5- 4-3-', '4-3- 2-3- 1--- ....',
    ],
    flute: {
      1: '.... .... 8-7- 6-5-',
      4: '8--- 9-8- 7-6- 5---',
      5: '6-5- 4-3- 2-3- 4---',
      7: '.... 5-4- 3-2- 1---',
    },
  },

  // Soolai Bazaar: sparkling, joyful Hamsadhwani salon duet
  salon: {
    bpm: 96,
    scale: HAMSADHWANI,
    style: 'salon',
    arp: [1, 2, 3, 4, 5, 4, 3, 2, 1, 3, 4, 6, 5, 4, 3, 2],
    bassProgression: [0, 7, 0, 7, 4, 7, 2, 0],
    veena: [
      '1-2- 3-4- 5-4- 3-2-', '3-4- 5-6- 4--- ....',
      '6-5- 4-3- 4-3- 2-1-', '2-3- 4-2- 1--- ..23',
      '4-5- 6-7- 6-5- 4-3-', '5-4- 3-2- 4--- ..34',
      '1-2- 3-4- 6-5- 4-3-', '4-3- 2-3- 1--- ....',
    ],
    flute: {
      1: '.... .... 6-5- 4-3-',
      3: '.... .... 4-5- 6---',
      4: '6--- 7-6- 5--- 4---',
      5: '6-5- 4-3- 2--- ....',
      7: '.... 5-4- 3-2- 1---',
    },
  },

  // Dusk / Night & Era III: soulful, tender Shivaranjani flute nocturne
  dusk: {
    bpm: 78,
    scale: SHIVARANJANI,
    style: 'nocturne',
    arp: [1, 4, 3, 4, 6, 4, 3, 2, 1, 4, 5, 4, 3, 2, 1, 4],
    bassProgression: [0, 0, 3, 7, 9, 7, 3, 0],
    veena: [
      '1--- 3-4- 5--- 4-3-', '2--- 3-2- 1--- ....',
      '1--- 3-4- 6--- 5-4-', '3--- 2-1- 1--- ....',
      '4--- 5-6- 5--- 4-3-', '4-3- 2--- 3--- 2---',
      '1--- 3-4- 5-4- 3-2-', '2--- 1--- 1--- ....',
    ],
    flute: {
      0: '.... .... 6--- 5-4-',
      1: '3--- 4-3- 2--- ....',
      2: '.... .... 7-6- 5---',
      3: '4-3- 2--- 1--- ....',
      4: '6--- 7-6- 5--- 4---',
      5: '5-4- 3--- 2--- ....',
      7: '.... 4-3- 2--- 1---',
    },
  },
} satisfies Record<string, Theme>;

type Cue = keyof typeof themes;

export function selectCue({ mode, district, watches, era }: MusicContext): Cue {
  if (mode === 'title') return 'table';
  if (watches <= 1 || era === 3) return 'dusk';
  if (district === 'pan_supari') return 'royal';
  if (district === 'moorish_quarter' || district === 'vitthala_bazaar') return 'exchange';
  if (district === 'soolai_bazaar') return 'salon';
  return 'market';
}

// Warm acoustic D-Sa tuning (D4 = 293.66 Hz; Tanpura & bass sit cleanly below in D2/D3/A3!)
const SA = 293.6648;

function buildCourtyardImpulse(ctx: BaseAudioContext): AudioBuffer {
  const seconds = 1.45;
  const len = Math.floor(ctx.sampleRate * seconds);
  const buf = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const data = buf.getChannelData(ch);
    let lp = 0;
    for (let i = 0; i < len; i++) {
      const t = i / ctx.sampleRate;
      const decay = Math.exp(-t * 3.1);
      const white = Math.random() * 2 - 1;
      // Warm stone-temple lowpass smoothing on reverb tail
      lp = lp * 0.68 + white * 0.32;
      data[i] = lp * decay * 0.55;
    }
    // Crisp early stone courtyard reflections
    for (const [ms, amp] of [[19, 0.28], [34, 0.2], [53, 0.14]] as const) {
      const idx = Math.floor(((ms + ch * 4) / 1000) * ctx.sampleRate);
      if (idx < len) data[idx] = (data[idx] ?? 0) + amp;
    }
  }
  return buf;
}

/** Lush procedural Vijayanagara score engine using Web Audio acoustic synthesis. */
export class Music {
  private ctx: BaseAudioContext;
  private dryBus: GainNode;
  private wetBus: GainNode;
  private reverb: ConvolverNode;
  private ensemble: GainNode;
  private noiseBuf: AudioBuffer;
  private cue: Cue = 'table';
  private requested: Cue = 'table';
  private night = false;
  private step = 0;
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

    this.dryBus = ctx.createGain();
    this.dryBus.gain.value = 0.88;

    this.wetBus = ctx.createGain();
    this.wetBus.gain.value = 0.34;

    this.reverb = ctx.createConvolver();
    this.reverb.buffer = buildCourtyardImpulse(ctx);

    this.ensemble = ctx.createGain();
    this.ensemble.connect(this.dryBus);
    this.ensemble.connect(this.reverb);
    this.reverb.connect(this.wetBus);

    this.dryBus.connect(warmth);
    this.wetBus.connect(warmth);
    warmth.connect(comp);
    comp.connect(output);

    // Reusable short noise buffer for pluck transients, flute breath, and percussion
    this.noiseBuf = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * 0.25), ctx.sampleRate);
    const data = this.noiseBuf.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  }

  updateContext(context: MusicContext) {
    this.requested = selectCue(context);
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

  private schedule() {
    const now = this.ctx.currentTime;
    if (this.nextTime < now + 0.01) {
      if (now - this.nextTime > 2) this.droneStep = 0;
      this.nextTime = now + 0.03;
    }

    while (this.nextTime < now + 0.18) {
      const t = this.nextTime;

      // Smooth crossfade on beat boundaries when entering a new district or watch
      if (this.cue !== this.requested && this.step % 4 === 0) {
        const old = this.ensemble;
        old.gain.setTargetAtTime(0.0001, t, 0.14);
        this.ensemble = this.ctx.createGain();
        this.ensemble.gain.setValueAtTime(0.0001, t);
        this.ensemble.gain.setTargetAtTime(1, t, 0.12);
        this.ensemble.connect(this.dryBus);
        this.ensemble.connect(this.reverb);
        this.cue = this.requested;
        this.step = 0;
      }

      const theme: Theme = themes[this.cue];
      const slot = 30 / theme.bpm; // eighth-note duration
      const bar = Math.floor(this.step / 16) % 8;
      const beat = this.step % 16;
      const repeat = this.step >= 128;

      // 1. Warm breathing Tanpura drone (independent cycle)
      if (this.droneStep % 4 === 0) {
        this.playTanpura(t, slot * 14, this.droneStep);
      }
      this.droneStep = (this.droneStep + 1) % 16;

      // 2. Warm grounded plucked bass pulse on beats 1, 5, 7 (Adi tala anchor)
      this.playBass(theme, bar, beat, slot, t);

      // 3. Shimmering Santoor / harp accompaniment arpeggio
      this.playSantoorArp(theme, bar, beat, slot, t, repeat);

      // 4. Expressive Saraswati Veena / Oud lead melody
      this.playLead(theme, theme.veena[bar]!, beat, slot, t);

      // 5. Breathy Venu bamboo flute call-and-response
      const fluteLine = theme.flute[bar];
      if (fluteLine && !(repeat && bar === 7)) {
        this.playFluteLine(theme, fluteLine, beat, slot, t);
      }

      // 6. Musical Mridangam, ghungroo & ceremonial temple bells
      this.playPercussion(theme, bar, beat, t, repeat);

      this.step = (this.step + 1) % 256;
      this.nextTime += slot;
    }
  }

  private degreeHz(scale: readonly number[], degreeZeroBased: number, octaveShift = 0): number {
    const oct = Math.floor(degreeZeroBased / scale.length) + octaveShift;
    const idx = ((degreeZeroBased % scale.length) + scale.length) % scale.length;
    return SA * 2 ** (oct + scale[idx]! / 12);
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
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    osc1.type = 'sawtooth';
    osc2.type = 'triangle';

    // Gentle gamaka pitch glide when approaching from an adjacent swara
    osc1.frequency.setValueAtTime(fromHz, t);
    osc2.frequency.setValueAtTime(fromHz * (shimmer ? 2.002 : 1.003), t);
    if (fromHz !== hz) {
      osc1.frequency.exponentialRampToValueAtTime(hz, t + 0.048);
      osc2.frequency.exponentialRampToValueAtTime(hz * (shimmer ? 2.002 : 1.003), t + 0.048);
    }

    const mix1 = this.ctx.createGain();
    const mix2 = this.ctx.createGain();
    mix1.gain.value = shimmer ? 0.28 : 0.45;
    mix2.gain.value = shimmer ? 0.55 : 0.65;

    // Plucked string brightness envelope — bright attack settling into mellow wooden resonance!
    const filt = this.ctx.createBiquadFilter();
    filt.type = 'lowpass';
    filt.Q.value = shimmer ? 1.8 : 1.2;
    filt.frequency.setValueAtTime(brightHz, t);
    filt.frequency.exponentialRampToValueAtTime(Math.max(180, warmHz), t + Math.min(0.45, dur * 0.72));

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, t);
    env.gain.linearRampToValueAtTime(gainLevel, t + 0.008);
    env.gain.exponentialRampToValueAtTime(gainLevel * 0.36, t + Math.min(0.24, dur * 0.45));
    env.gain.exponentialRampToValueAtTime(0.0001, t + dur);

    const panner = this.ctx.createStereoPanner();
    panner.pan.value = pan;

    osc1.connect(mix1).connect(filt);
    osc2.connect(mix2).connect(filt);
    filt.connect(env).connect(panner).connect(this.ensemble);

    osc1.start(t);
    osc2.start(t);
    osc1.stop(t + dur + 0.02);
    osc2.stop(t + dur + 0.02);

    // Subtle wooden plectrum / fingernail pluck transient
    const click = this.ctx.createBufferSource();
    click.buffer = this.noiseBuf;
    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = Math.min(4200, hz * 4.5);
    bp.Q.value = 2.4;
    const cEnv = this.ctx.createGain();
    cEnv.gain.setValueAtTime(gainLevel * 0.22, t);
    cEnv.gain.exponentialRampToValueAtTime(0.0001, t + 0.016);
    click.connect(bp).connect(cEnv).connect(panner);
    click.start(t);
    click.stop(t + 0.02);
  }

  private playLead(theme: Theme, line: string, beat: number, slot: number, t: number) {
    const notes = line.replaceAll(' ', '');
    const degree = Number(notes[beat]) - 1;
    if (!(degree >= 0)) return;

    let length = 1;
    while (notes[beat + length] === '-') length++;

    const hz = this.degreeHz(theme.scale, degree, 0);
    const prevChar = notes.slice(0, beat).replace(/[-.]+$/, '').at(-1);
    const prevDeg = prevChar ? Number(prevChar) - 1 : -1;
    const fromHz =
      length >= 2 && prevDeg >= 0 && Math.abs(prevDeg - degree) === 1
        ? this.degreeHz(theme.scale, prevDeg, 0)
        : hz;

    const isSilk = theme.style === 'silkroad';
    const isSoft = theme.style === 'nocturne' || theme.style === 'prelude';
    const accent = beat % 4 === 0 ? 1.0 : 0.84;
    const level = (isSoft ? 0.085 : 0.115) * accent;
    const dur = slot * length * (isSilk ? 0.92 : 1.15) + 0.16;

    this.playPluck(
      t,
      hz,
      dur,
      level,
      -0.18,
      isSilk ? 3800 : 3100,
      isSilk ? 720 : 620,
      fromHz,
      false,
    );
  }

  /** Shimmering Santoor / harp accompaniment giving cozy RPG warmth & sparkle */
  private playSantoorArp(theme: Theme, bar: number, beat: number, slot: number, t: number, repeat: boolean) {
    // Softly alternate density between first & second 8-bar pass so the loop breathes
    if (theme.style === 'nocturne' && beat % 2 === 1) return;
    if (theme.style === 'bazaar' && !repeat && beat % 2 === 1 && beat !== 3 && beat !== 11) return;
    if (theme.style === 'royal' && beat % 2 === 1 && beat !== 7) return;

    const deg = (theme.arp[beat] ?? 1) - 1;
    // Gently lift arpeggio harmony on B-section (bars 4–5)
    const lift = bar === 4 || bar === 5 ? 1 : 0;
    const hz = this.degreeHz(theme.scale, deg + lift, theme.style === 'prelude' ? 0 : -1);
    const level = theme.style === 'prelude' ? 0.048 : theme.style === 'nocturne' ? 0.036 : 0.042;
    const pan = beat % 2 === 0 ? 0.24 : -0.24;
    this.playPluck(t, hz, slot * 2.4 + 0.12, level, pan, 4200, 900, hz, true);
  }

  /** Warm grounded acoustic bass pulse */
  private playBass(theme: Theme, bar: number, beat: number, slot: number, t: number) {
    if (theme.style === 'prelude' && beat !== 0 && beat !== 8) return;
    if (theme.style === 'nocturne' && beat !== 0) return;
    const playBeat = beat === 0 || beat === 8 || (theme.style === 'bazaar' && beat === 12) || (theme.style === 'silkroad' && (beat === 6 || beat === 12));
    if (!playBeat) return;

    const semi = theme.bassProgression[bar] ?? 0;
    const rootHz = (SA / 4) * 2 ** (semi / 12); // D2 register (~73–123 Hz)
    const hz = beat === 8 && theme.style !== 'nocturne' ? rootHz * 1.5 : rootHz; // fifth bounce on beat 5!

    const osc = this.ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(hz, t);

    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(420, t);
    lp.frequency.exponentialRampToValueAtTime(160, t + 0.35);

    const env = this.ctx.createGain();
    const level = theme.style === 'nocturne' ? 0.085 : 0.11;
    const dur = slot * 3.2;
    env.gain.setValueAtTime(0.0001, t);
    env.gain.linearRampToValueAtTime(level, t + 0.015);
    env.gain.exponentialRampToValueAtTime(0.0001, t + dur);

    osc.connect(lp).connect(env).connect(this.ensemble);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  }

  /** Expressive Venu bamboo flute with breathy attack & smooth sine LFO vibrato */
  private playFluteLine(theme: Theme, line: string, beat: number, slot: number, t: number) {
    const notes = line.replaceAll(' ', '');
    const degree = Number(notes[beat]) - 1;
    if (!(degree >= 0)) return;

    let length = 1;
    while (notes[beat + length] === '-') length++;

    const hz = this.degreeHz(theme.scale, degree, 1); // Singing octave D5–A5 above the Veena!
    const dur = length * slot + 0.14;
    const level = theme.style === 'nocturne' ? 0.072 : 0.056;

    const osc = this.ctx.createOscillator();
    const overtone = this.ctx.createOscillator();
    osc.type = 'sine';
    overtone.type = 'triangle';
    osc.frequency.setValueAtTime(hz * 0.985, t);
    osc.frequency.exponentialRampToValueAtTime(hz, t + 0.065);
    overtone.frequency.setValueAtTime(hz * 2, t);

    // Smooth real LFO vibrato fading in gracefully after note settles
    const lfo = this.ctx.createOscillator();
    const lfoGain = this.ctx.createGain();
    lfo.frequency.value = 5.1;
    lfoGain.gain.setValueAtTime(0, t);
    lfoGain.gain.linearRampToValueAtTime(hz * 0.006, t + Math.min(0.28, dur * 0.5));
    lfo.connect(lfoGain);
    lfoGain.connect(osc.frequency);

    const g1 = this.ctx.createGain();
    const g2 = this.ctx.createGain();
    g1.gain.value = 1;
    g2.gain.value = 0.09;

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, t);
    env.gain.linearRampToValueAtTime(level, t + 0.085);
    env.gain.linearRampToValueAtTime(level * 0.82, t + dur * 0.72);
    env.gain.exponentialRampToValueAtTime(0.0001, t + dur);

    const pan = this.ctx.createStereoPanner();
    pan.pan.value = 0.24;

    osc.connect(g1).connect(env);
    overtone.connect(g2).connect(env);
    env.connect(pan).connect(this.ensemble);

    // Gentle bamboo breath chiff on attack
    const air = this.ctx.createBufferSource();
    air.buffer = this.noiseBuf;
    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = hz * 1.9;
    bp.Q.value = 3.2;
    const aEnv = this.ctx.createGain();
    aEnv.gain.setValueAtTime(0.0001, t);
    aEnv.gain.linearRampToValueAtTime(level * 0.16, t + 0.04);
    aEnv.gain.exponentialRampToValueAtTime(0.0001, t + 0.14);
    air.connect(bp).connect(aEnv).connect(pan);

    osc.start(t);
    overtone.start(t);
    lfo.start(t);
    air.start(t);
    osc.stop(t + dur + 0.03);
    overtone.stop(t + dur + 0.03);
    lfo.stop(t + dur + 0.03);
    air.stop(t + 0.16);
  }

  /** Soft, warm, perfectly-in-tune Tanpura harmonic bed (Pa – Sa – Sa – Low Sa) */
  private playTanpura(t: number, dur: number, beat: number) {
    const hz = beat === 0 ? SA / 2 : beat === 4 ? (SA / 2) * 1.5 : SA / 2;
    const osc = this.ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(hz, t);

    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(920, t);
    lp.frequency.exponentialRampToValueAtTime(420, t + dur * 0.8);

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, t);
    env.gain.linearRampToValueAtTime(0.022, t + 0.35);
    env.gain.exponentialRampToValueAtTime(0.0001, t + dur);

    osc.connect(lp).connect(env).connect(this.dryBus);
    osc.start(t);
    osc.stop(t + dur + 0.03);
  }

  /** Musical Mridangam (bass thom + tuned nam), soft ghungroo shimmer, & Royal temple bell */
  private playPercussion(theme: Theme, bar: number, beat: number, t: number, repeat: boolean) {
    if (theme.style === 'prelude') {
      // Gentle temple bell shimmer on bar 0 & 4 of title prelude
      if ((bar === 0 || bar === 4) && beat === 0) this.playBell(t, SA * 2, 0.028);
      return;
    }
    if (theme.style === 'nocturne') {
      if (!this.night && beat === 0 && bar % 2 === 0) this.playThom(t, 0.055);
      return;
    }

    const soft = theme.style === 'salon' || bar === 7;
    const lv = soft ? 0.58 : 1.0;

    // 1. Warm Mridangam bass Thom (Adi Tala bounce)
    if (beat === 0 || beat === 8 || (!soft && beat === 11)) {
      this.playThom(t, 0.105 * lv);
    }

    // 2. Tuned woody Mridangam right head (Nam / Chapu)
    const namSlots = theme.style === 'silkroad' ? [3, 6, 10, 13, 14] : [2, 6, 10, 14];
    if (namSlots.includes(beat) || (!soft && beat === 15 && bar % 2 === 1 && !repeat)) {
      this.playNam(t, 0.055 * lv);
    }

    // 3. Soft rhythmic ghungroo / manjira pulse (gentle high chime, never harsh white noise)
    if (beat % 4 === 2 && !soft) {
      this.playShaker(t, 0.018 * lv);
    }

    // 4. Ceremonial royal temple bell & nagada accent in the Royal Centre
    if (theme.style === 'royal' && beat === 0 && bar % 4 === 0) {
      this.playBell(t, SA * 2, 0.036);
    }
  }

  private playThom(t: number, level: number) {
    const osc = this.ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(142, t);
    osc.frequency.exponentialRampToValueAtTime(73.4, t + 0.09);

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, t);
    env.gain.linearRampToValueAtTime(level, t + 0.006);
    env.gain.exponentialRampToValueAtTime(0.0001, t + 0.24);

    osc.connect(env).connect(this.ensemble);
    osc.start(t);
    osc.stop(t + 0.26);
  }

  private playNam(t: number, level: number) {
    const osc = this.ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(340, t);
    osc.frequency.exponentialRampToValueAtTime(SA, t + 0.045);

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, t);
    env.gain.linearRampToValueAtTime(level, t + 0.004);
    env.gain.exponentialRampToValueAtTime(0.0001, t + 0.11);

    const pan = this.ctx.createStereoPanner();
    pan.pan.value = 0.14;
    osc.connect(env).connect(pan).connect(this.ensemble);
    osc.start(t);
    osc.stop(t + 0.13);
  }

  private playShaker(t: number, level: number) {
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    const hp = this.ctx.createBiquadFilter();
    hp.type = 'bandpass';
    hp.frequency.value = 5800;
    hp.Q.value = 3.5;

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, t);
    env.gain.linearRampToValueAtTime(level, t + 0.006);
    env.gain.exponentialRampToValueAtTime(0.0001, t + 0.065);

    const pan = this.ctx.createStereoPanner();
    pan.pan.value = 0.32;
    src.connect(hp).connect(env).connect(pan).connect(this.ensemble);
    src.start(t);
    src.stop(t + 0.08);
  }

  private playBell(t: number, hz: number, level: number) {
    for (const [ratio, amp, decay] of [[1, 1, 1.3], [2.756, 0.35, 0.75]] as const) {
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(hz * ratio, t);
      const env = this.ctx.createGain();
      env.gain.setValueAtTime(0.0001, t);
      env.gain.linearRampToValueAtTime(level * amp, t + 0.006);
      env.gain.exponentialRampToValueAtTime(0.0001, t + decay);
      osc.connect(env).connect(this.ensemble);
      osc.start(t);
      osc.stop(t + decay + 0.03);
    }
  }
}

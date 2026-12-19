import { Music } from './music.ts';
import type { MusicContext, StingerId } from './music.ts';

export type VolumeStep = 0 | 1 | 2 | 3;
export type AudioBus = 'music' | 'sfx';
export interface AudioSettings { music: VolumeStep; sfx: VolumeStep; muted: boolean }
/** Gain for each volume step */
const STEP_GAIN = [0, 0.25, 0.55, 1] as const;

/** Reads saved settings; anything missing or malformed falls back to full volume, unmuted. */
export function parseAudioSettings(raw: string | null): AudioSettings {
  let v: Partial<Record<keyof AudioSettings, unknown>> | null = null;
  try { v = JSON.parse(raw ?? 'null'); } catch { /* corrupt save */ }
  const step = (n: unknown) => (n === 0 || n === 1 || n === 2 ? n : 3);
  return { music: step(v?.music), sfx: step(v?.sfx), muted: v?.muted === true };
}

export class AudioCue {
  private ctx: AudioContext | null = null;
  private master?: GainNode;
  private buses?: Record<AudioBus, GainNode>;
  private music?: Music;
  private scene?: MusicContext;
  settings: Readonly<AudioSettings>;

  constructor(settings: AudioSettings = parseAudioSettings(null)) {
    this.settings = settings;
  }

  get muted() { return this.settings.muted; }

  set muted(muted: boolean) { this.configure({ muted }); }

  /** Single write path for mute and volumes. Safe before the AudioContext exists. */
  configure(change: Partial<AudioSettings>) {
    this.settings = { ...this.settings, ...change };
    const { muted, music, sfx } = this.settings;
    if (this.ctx && this.master && this.buses) {
      const now = this.ctx.currentTime;
      this.master.gain.setTargetAtTime(muted ? 0 : 1, now, 0.025);
      this.buses.music.gain.setTargetAtTime(STEP_GAIN[music] * 0.7, now, 0.025);
      this.buses.sfx.gain.setTargetAtTime(STEP_GAIN[sfx], now, 0.025);
    }
    if (muted || !music) this.music?.stop();
    if (!muted) this.unlock();
  }

  /** One tap: 3 -> 2 -> 1 -> 0 -> 3. Touching a volume always unmutes. */
  cycle(bus: AudioBus) {
    this.configure({ [bus]: (this.settings[bus] + 3) % 4, muted: false });
  }

  stinger(id: StingerId) {
    this.unlock();
    if (!this.muted && this.settings.music) this.music?.stinger(id);
  }

  updateContext(scene: MusicContext) {
    this.scene = scene;
    this.music?.updateContext(scene);
  }

  unlock() {
    if (this.muted || typeof window === 'undefined' || typeof AudioContext === 'undefined') return;
    if (!this.ctx) {
      try {
        this.ctx = new AudioContext();
        this.master = this.ctx.createGain();
        this.master.connect(this.ctx.destination);
        this.buses = { music: this.ctx.createGain(), sfx: this.ctx.createGain() };
        this.buses.music.gain.value = STEP_GAIN[this.settings.music] * 0.7;
        this.buses.sfx.gain.value = STEP_GAIN[this.settings.sfx];
        this.buses.music.connect(this.master);
        this.buses.sfx.connect(this.master);
        this.music = new Music(this.ctx, this.buses.music);
        if (this.scene) this.music.updateContext(this.scene);
      } catch {
        void this.ctx?.close().catch(() => {});
        this.ctx = null;
        return;
      }
    }
    if (this.ctx.state !== 'running') {
      void this.ctx.resume().catch(() => {});
    }
    if (this.settings.music) this.music?.start();
  }

  private noiseBuf?: AudioBuffer;

  /** Band-passed white noise whose centre falls as it fades, like water settling */
  private noise(gain: number, dur: number, hz: number) {
    if (this.muted || !this.ctx || !this.buses) return;
    const now = this.ctx.currentTime;
    if (!this.noiseBuf) {
      this.noiseBuf = this.ctx.createBuffer(1, this.ctx.sampleRate, this.ctx.sampleRate);
      const d = this.noiseBuf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.Q.value = 0.9;
    bp.frequency.setValueAtTime(hz, now);
    bp.frequency.exponentialRampToValueAtTime(hz * 0.4, now + dur);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(gain, now + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    src.connect(bp).connect(g).connect(this.buses.sfx);
    src.start(now, Math.random() * 0.5);
    src.stop(now + dur + 0.02);
  }

  private tone(freq: number, dur: number, type: OscillatorType = 'triangle', gain = 0.08, delay = 0) {
    if (this.muted || !this.ctx || !this.buses) return;
    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(gain, now + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(g);
    g.connect(this.buses.sfx);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  coin(profit = true) {
    this.unlock();
    this.tone(profit ? 880 : 660, 0.11, 'triangle', 0.08, 0);
    this.tone(profit ? 1318 : 523, 0.14, 'triangle', 0.07, 0.07);
  }

  bell() {
    this.unlock();
    this.tone(440, 0.55, 'sine', 0.09, 0);
    this.tone(880, 0.42, 'sine', 0.04, 0.01);
    this.tone(659, 0.5, 'sine', 0.05, 0.14);
  }

  insight() {
    this.unlock();
    this.tone(523.25, 0.16, 'triangle', 0.08, 0);
    this.tone(659.25, 0.16, 'triangle', 0.08, 0.1);
    this.tone(783.99, 0.28, 'triangle', 0.09, 0.2);
  }

  gate() {
    this.unlock();
    this.tone(220, 0.16, 'square', 0.08, 0);
    this.tone(185, 0.22, 'square', 0.08, 0.1);
    this.tone(110, 0.4, 'triangle', 0.1, 0.1);
  }

  /** Stepping into the tank or canal (big), or one wading stride (small) */
  splash(big = true) {
    this.unlock();
    this.noise(big ? 0.16 : 0.05, big ? 0.32 : 0.18, big ? 1400 : 900);
  }

  warn() {
    this.unlock();
    this.tone(196, 0.16, 'sawtooth', 0.05, 0);
    this.tone(146.8, 0.24, 'sawtooth', 0.06, 0.12);
  }

  click() {
    this.unlock();
    this.tone(580, 0.05, 'triangle', 0.05, 0);
  }
}

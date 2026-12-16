import { Music } from './music.ts';
import type { MusicContext } from './music.ts';

export class AudioCue {
  private ctx: AudioContext | null = null;
  private master?: GainNode;
  private music?: Music;
  private scene?: MusicContext;
  private silent = false;

  get muted() { return this.silent; }

  set muted(value: boolean) {
    if (this.silent === value) return;
    this.silent = value;
    if (this.ctx && this.master) {
      this.master.gain.setTargetAtTime(value ? 0 : 1, this.ctx.currentTime, 0.025);
    }
    if (value) this.music?.stop();
    else this.unlock();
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
        const backing = this.ctx.createGain();
        backing.gain.value = 0.7;
        backing.connect(this.master);
        this.music = new Music(this.ctx, backing);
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
    this.music?.start();
  }

  private tone(freq: number, dur: number, type: OscillatorType = 'triangle', gain = 0.08, delay = 0) {
    if (this.muted || !this.ctx || !this.master) return;
    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(gain, now + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(g);
    g.connect(this.master);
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
    this.tone(220, 0.14, 'square', 0.05, 0);
    this.tone(185, 0.18, 'square', 0.05, 0.1);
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

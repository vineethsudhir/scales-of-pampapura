import assert from 'node:assert/strict';
import { test } from 'node:test';
import { AudioCue, parseAudioSettings } from '../src/engine/audio.ts';
import { grandeurTier, layers, loopSeconds, Music, selectCue, STINGERS, themes, TRACK_LIST } from '../src/engine/music.ts';
import type { Cue, Grandeur, MusicContext, Part, StingerId } from '../src/engine/music.ts';
import { C, DISTRICT_IDS } from '../src/sim/data.ts';
import { era } from '../src/sim/engine.ts';

const day: MusicContext = { mode: 'play', district: 'hampi_bazaar', watches: 4, era: era(1), tier: 0, ending: null };
const cues = Object.keys(themes) as Cue[];
const tiers: readonly Grandeur[] = [0, 1, 2, 3];

/** Fake Web Audio graph. Every node accepts anything; every AudioParam call is recorded and range-checked. */
function fakeAudio() {
  const ctx = { currentTime: 0, sampleRate: 8000 } as Record<string, unknown> & { currentTime: number };
  const starts: number[] = [];
  const problems: string[] = [];
  const param = () => new Proxy({ value: 0 } as Record<string, unknown>, {
    get: (o, k) => k in o ? o[k as string] : (v: number | Float32Array, t: number) => {
      const name = String(k);
      if (name === 'cancelScheduledValues') return;
      if (!Number.isFinite(t) || t < ctx.currentTime) problems.push(`${name} at ${t}, now ${ctx.currentTime}`);
      if (typeof v === 'number' && !Number.isFinite(v)) problems.push(`${name} value ${v}`);
      if (name.startsWith('exponential') && !((v as number) > 0)) problems.push(`${name} to ${v}`);
    },
  });
  const node = (): unknown => {
    const params: Record<string, unknown> = {};
    return new Proxy({} as Record<string, unknown>, {
      get: (o, k) => {
        const name = String(k);
        if (k in o) return o[name];
        if (name === 'connect') return (to: unknown) => to;
        if (name === 'start') return (t: number) => { starts.push(t); };
        if (name === 'stop' || name === 'setPeriodicWave') return () => {};
        if (name === 'getChannelData') return () => new Float32Array(4);
        return (params[name] ??= param());
      },
    });
  };
  const proxy = new Proxy(ctx, { get: (o, k) => (k in o ? o[k as string] : node) });
  return { ctx, starts, problems, proxy: proxy as unknown as BaseAudioContext, out: node() as AudioNode };
}

test('cues follow the trading ring and the outer districts; title, Royal Centre and the Council seat are imperial', () => {
  assert.deepEqual(DISTRICT_IDS.map((district) => selectCue({ ...day, district, watches: 2, era: era(C.eraIII - 1) })),
    ['market', 'canal', 'imperial', 'exchange', 'vitthala', 'salon', 'market', 'canal']);
  for (const district of DISTRICT_IDS) {
    for (const watches of [1, 0]) assert.equal(selectCue({ ...day, district, watches }), 'dusk');
    assert.equal(selectCue({ ...day, district, era: era(C.eraIII) }), 'dusk');
    assert.equal(selectCue({ ...day, district, mode: 'title', watches: 0, era: 3 }), 'imperial');
    assert.equal(selectCue({ ...day, district, watches: 0, ending: 'council' }), 'imperial');
    for (const ending of ['banished', 'chandragiri', 'vesuvius'] as const) {
      assert.equal(selectCue({ ...day, district, era: 3, ending }), 'dusk');
    }
  }
});

test('the hall lists all eight cues once, each with its own title and raga', () => {
  assert.equal(cues.length, 8);
  assert.deepEqual(TRACK_LIST.map(t => t.id).sort(), [...cues].sort());
  for (const key of ['title', 'raga', 'place'] as const) {
    assert.ok(TRACK_LIST.every(t => t[key].trim()));
    assert.equal(new Set(TRACK_LIST.map(t => t[key])).size, 8);
  }
});

test('pins override district, night and era until cleared, except on title and Council', () => {
  for (const pinnedCue of cues) {
    const pinned = { ...day, pinnedCue };
    assert.equal(selectCue(pinned), pinnedCue);
    assert.equal(selectCue({ ...pinned, watches: 0, era: 3 }), pinnedCue);
    assert.equal(selectCue({ ...pinned, mode: 'title' }), 'imperial');
    assert.equal(selectCue({ ...pinned, ending: 'council' }), 'imperial');
  }
  for (const pinnedCue of [null, 'unknown' as Cue, 'constructor' as Cue]) {
    assert.equal(selectCue({ ...day, pinnedCue }), 'market');
    assert.equal(selectCue({ ...day, pinnedCue, watches: 1 }), 'dusk');
  }
});

test('every theme is four distinct Adi tala sections that start from an alap and resolve to Sa', () => {
  for (const cue of cues) {
    const t = themes[cue];
    assert.equal(t.veena.length, 16, cue);
    assert.equal(t.bass.length, 16, cue);
    assert.equal(t.arp.length, 16, cue);
    assert.equal(t.scale[0], 0, cue);
    assert.ok(t.alap.length >= 1, cue);
    for (const line of [...t.alap, ...t.veena, ...Object.values(t.flute)]) {
      assert.match(line.replaceAll(' ', ''), /^[1-9.][1-9.-]{15}$/, `${cue}: ${line}`);
    }
    for (const bar of Object.keys(t.flute)) assert.ok(Number(bar) < 16, cue);
    assert.deepEqual([...new Set(t.form)].sort(), ['A', 'B', 'C', 'D'], cue);
    assert.equal(t.form.at(-1), 'D', cue);
    assert.equal(new Set([0, 4, 8, 12].map((i) => t.veena.slice(i, i + 4).join())).size, 4, `${cue} repeats a section`);
    assert.match(t.veena[15]!, /1[-. ]*$/, cue);
  }
});

test('one pass of each form lasts 75–120 s, and the imperial cue is the slowest', () => {
  for (const cue of cues) {
    const s = loopSeconds(cue);
    assert.ok(s >= 75 && s <= 120, `${cue} ${s.toFixed(1)} s`);
    if (cue !== 'imperial') assert.ok(themes[cue].bpm > themes.imperial.bpm);
  }
});

test('grandeur tier follows the roads as they open, then the voyage thresholds for worth and Maryada', () => {
  assert.equal(grandeurTier(2, 1e6, 100), 0);
  assert.equal(grandeurTier(4, 1e6, 100), 1);
  assert.equal(grandeurTier(9, 1e6, 100), 2);
  assert.equal(grandeurTier(10, C.voyageWorth - 1, C.voyageMaryada), 2);
  assert.equal(grandeurTier(10, C.voyageWorth, C.voyageMaryada - 1), 2);
  assert.equal(grandeurTier(10, C.voyageWorth, C.voyageMaryada), 3);
});

test('layers only ever grow with the tier; imperial always has the full court, dusk never does', () => {
  for (const cue of cues) for (const part of ['a', 'A', 'B', 'C', 'D'] as Part[]) {
    for (const tier of tiers.slice(1)) {
      const now = layers(cue, part, tier);
      for (const l of layers(cue, part, (tier - 1) as Grandeur)) assert.ok(now.includes(l), `${cue} ${part} lost ${l} at tier ${tier}`);
    }
    assert.deepEqual(layers('dusk', part, 3), []);
    assert.deepEqual(layers('imperial', part, 0), layers('imperial', part, 3));
  }
  assert.deepEqual(layers('market', 'D', 0), []);
  assert.deepEqual(layers('market', 'D', 1), ['reed']);
  assert.deepEqual(layers('market', 'D', 2), ['reed', 'bheri']);
  assert.deepEqual(layers('market', 'D', 3), ['reed', 'bheri', 'horn']);
  assert.deepEqual(layers('imperial', 'A', 0), ['reed', 'bheri', 'horn']);
});

test('the scheduler plays a whole pass of every cue at every tier without an invalid Web Audio call', (t) => {
  t.mock.timers.enable({ apis: ['setInterval'] });
  for (const cue of cues) {
    const counts = tiers.map((tier) => {
      const { ctx, starts, problems, proxy, out } = fakeAudio();
      const m = new Music(proxy, out);
      m.updateContext({ ...day, pinnedCue: cue, tier });
      m.start();
      for (const end = loopSeconds(cue) + 30; ctx.currentTime < end; ctx.currentTime += 0.1) t.mock.timers.tick(25);
      m.stop();
      assert.deepEqual(problems, [], `${cue} tier ${tier}`);
      const n = starts.length;
      ctx.currentTime += 1;
      t.mock.timers.tick(1000);
      assert.equal(starts.length, n, 'stop() must stop scheduling');
      return n;
    });
    if (cue === 'dusk' || cue === 'pillars') assert.equal(new Set(counts).size, 1, cue);
    else if (cue !== 'imperial') assert.ok(counts[0]! < counts[1]! && counts[1]! < counts[2]! && counts[2]! < counts[3]!, `${cue} ${counts}`);
  }
});

test('stingers are short, loud enough to notice, and schedule cleanly', () => {
  for (const id of Object.keys(STINGERS) as StingerId[]) {
    const notes = STINGERS[id];
    const len = Math.max(...notes.map(([, at, , l]) => at + l));
    assert.ok(len <= (id.startsWith('ending') ? 5 : 2.6), `${id} ${len} s`);
    assert.equal(notes[0]![0], 'bheri', `${id} opens on the great drum`);
    for (const [, at, , l, level] of notes) assert.ok(at >= 0 && l > 0 && level > 0 && level <= 0.3, id);
    const { starts, problems, proxy, out } = fakeAudio();
    new Music(proxy, out).stinger(id);
    assert.deepEqual(problems, [], id);
    assert.ok(starts.length > notes.length, id);
  }
  assert.ok(!STINGERS.endingBad.some(([v]) => v === 'horn'), 'no triumphal brass when the run ends badly');
});

test('audio is safe without a browser, including mute, volume and stingers', () => {
  const audio = new AudioCue();
  audio.updateContext(day);
  audio.unlock();
  audio.bell();
  audio.stinger('stageUp');
  audio.muted = true;
  audio.coin();
  audio.stinger('endingBad');
  assert.equal(audio.muted, true);
  audio.muted = false;
  audio.insight();
  assert.equal(audio.muted, false);
});

test('volume steps cycle 3 → 2 → 1 → 0 → 3 per bus and always unmute', () => {
  const audio = new AudioCue();
  for (const want of [2, 1, 0, 3]) { audio.cycle('music'); assert.equal(audio.settings.music, want); }
  assert.equal(audio.settings.sfx, 3, 'the other bus is untouched');
  audio.muted = true;
  audio.cycle('sfx');
  assert.deepEqual(audio.settings, { music: 3, sfx: 2, muted: false });
});

test('audio settings survive a round trip and any corrupt value falls back to the default', () => {
  const full = { music: 3, sfx: 3, muted: false };
  for (const raw of [null, '', '{', 'null', '7', '{}', '{"music":9,"sfx":"1","muted":"yes"}']) assert.deepEqual(parseAudioSettings(raw), full, String(raw));
  const saved = { music: 1, sfx: 0, muted: true } as const;
  assert.deepEqual(parseAudioSettings(JSON.stringify(saved)), saved);
  assert.deepEqual(new AudioCue(saved).settings, saved);
});

test('gate cues are loud enough to hear over the score', () => {
  const peak = (id: StingerId, voice: string) => Math.max(0, ...STINGERS[id].filter(([v]) => v === voice).map(([, , , , l]) => l));
  for (const v of ['bheri', 'horn']) assert.ok(peak('gateCross', v) >= peak('stageUp', v), `gateCross ${v}`);
  assert.ok(peak('gateCross', 'reed') > 0, 'gateCross carries a reed melody');
  assert.ok(peak('barLift', 'horn') >= peak('stageUp', 'horn'), 'the guard\'s horn call');
});

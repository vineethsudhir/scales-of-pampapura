import assert from 'node:assert/strict';
import { test } from 'node:test';
import { AudioCue } from '../src/engine/audio.ts';
import { selectCue, themes } from '../src/engine/music.ts';
import type { MusicContext } from '../src/engine/music.ts';
import { RING } from '../src/sim/data.ts';
import { era } from '../src/sim/engine.ts';

const day: MusicContext = { mode: 'play', district: 'hampi_bazaar', watches: 4, era: era(1) };

test('district themes follow the trading ring and give way to dusk and the title', () => {
  assert.deepEqual(RING.map(district => selectCue({ ...day, district, watches: 2, era: era(20) })),
    ['market', 'market', 'royal', 'exchange', 'exchange', 'salon']);
  for (const district of RING) {
    for (const watches of [1, 0]) assert.equal(selectCue({ ...day, district, watches }), 'dusk');
    assert.equal(selectCue({ ...day, district, era: era(21) }), 'dusk');
    assert.equal(selectCue({ ...day, district, mode: 'title', watches: 0 }), 'table');
  }
});

test('each theme fits eight Adi tala cycles and resolves to Sa', () => {
  for (const [name, theme] of Object.entries(themes)) {
    assert.equal(theme.veena.length, 8, name);
    assert.equal(theme.scale[0], 0);
    for (const line of [...theme.veena, ...Object.values(theme.flute)]) {
      assert.match(line.replaceAll(' ', ''), /^[1-9.][1-9.-]{15}$/, name);
    }
    assert.match(theme.veena[7]!, /1[-. ]*$/, name);
  }
});

test('audio is safe without a browser, including mute and resume', () => {
  const audio = new AudioCue();
  audio.updateContext(day);
  audio.unlock();
  audio.bell();
  audio.muted = true;
  audio.coin();
  assert.equal(audio.muted, true);
  audio.muted = false;
  audio.insight();
  assert.equal(audio.muted, false);
});

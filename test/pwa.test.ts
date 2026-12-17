import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, it } from 'node:test';

const ROOT = process.cwd();
const PUBLIC = join(ROOT, 'public');
const DIST = join(ROOT, 'dist');

function readPngSize(file: string): { width: number; height: number } {
  const buf = readFileSync(file);
  assert.deepEqual(buf.subarray(0, 8), Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]), `${file} PNG header`);
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
}

describe('Offline PWA & GitHub Pages readiness', () => {
  it('manifest.webmanifest uses relative GitHub Pages paths and valid icons', () => {
    const manifestPath = join(PUBLIC, 'manifest.webmanifest');
    assert.ok(existsSync(manifestPath), 'manifest.webmanifest exists');
    const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));

    assert.equal(manifest.id, './');
    assert.equal(manifest.start_url, './');
    assert.equal(manifest.scope, './');
    assert.equal(manifest.display, 'standalone');
    assert.ok(Array.isArray(manifest.icons) && manifest.icons.length >= 2);

    for (const icon of manifest.icons) {
      assert.ok(icon.src.startsWith('./'), `icon src must be relative: ${icon.src}`);
      const full = join(PUBLIC, icon.src.slice(2));
      assert.ok(existsSync(full), `icon file exists: ${icon.src}`);
      if (icon.type === 'image/png') {
        const [w, h] = String(icon.sizes).split('x').map(Number);
        assert.deepEqual(readPngSize(full), { width: w, height: h }, `${icon.src} dimensions`);
      }
    }

    assert.deepEqual(readPngSize(join(PUBLIC, 'apple-touch-icon.png')), { width: 180, height: 180 });
  });

  it('index.html links PWA manifest and icons using relative paths', () => {
    const html = readFileSync(join(ROOT, 'index.html'), 'utf8');
    assert.ok(html.includes('href="./manifest.webmanifest"'), 'relative manifest link');
    assert.ok(html.includes('href="./icon.svg"'), 'relative svg icon link');
    assert.ok(html.includes('href="./apple-touch-icon.png"'), 'relative apple-touch-icon link');
    assert.ok(html.includes('apple-mobile-web-app-capable'), 'iOS standalone meta tag');
  });

  it('includes GitHub Pages .nojekyll and custom domain CNAME', () => {
    assert.ok(existsSync(join(PUBLIC, '.nojekyll')), 'public/.nojekyll exists');
    const cname = readFileSync(join(PUBLIC, 'CNAME'), 'utf8').trim();
    assert.equal(cname, 'hampi.vinith.in');
  });

  it('built dist/sw.js precaches all dist assets relative to registration scope', () => {
    const swPath = join(DIST, 'sw.js');
    if (!existsSync(swPath)) return; // pre-build run; checked after build in npm run check
    const sw = readFileSync(swPath, 'utf8');
    assert.match(sw, /const CACHE = "pampapura-[0-9a-f]{12}";/);
    assert.ok(sw.includes('self.registration.scope'), 'uses registration scope for GitHub Pages subpaths');
    assert.ok(sw.includes('"./"'), 'precaches root ./');
    assert.ok(sw.includes('"./index.html"'), 'precaches index.html');
    assert.ok(sw.includes('"./manifest.webmanifest"'), 'precaches manifest');
    assert.ok(!sw.includes('"./CNAME"'), 'does not precache CNAME');

    const builtAssets = readdirSync(join(DIST, 'assets'));
    assert.ok(builtAssets.length >= 2, 'JS and CSS assets built');
    for (const file of builtAssets) {
      assert.ok(sw.includes(`"./assets/${file}"`), `sw.js precaches ./assets/${file}`);
      if (file.endsWith('.js')) {
        const js = readFileSync(join(DIST, 'assets', file), 'utf8');
        assert.ok(!js.includes('__PAMPAPURA_DEV_DEBUG__'), 'dev debug menu is never shipped in production');
      }
    }
  });
});

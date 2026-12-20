import { createHash } from 'node:crypto';
import { copyFileSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { defineConfig } from 'vite';
import type { Plugin } from 'vite';
import { leanThree } from './tools/leanThree.ts';

function walkFiles(dir: string, root = dir): string[] {
  const out: string[] = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...walkFiles(full, root));
    } else if (entry.name !== 'sw.js' && entry.name !== '.nojekyll' && entry.name !== 'CNAME') {
      out.push('./' + relative(root, full).replace(/\\/g, '/'));
    }
  }
  return out.sort();
}

function offlinePwaPlugin(): Plugin {
  let outDir = 'dist';
  return {
    name: 'offline-pwa-sw',
    apply: 'build',
    configResolved(cfg) {
      outDir = cfg.build.outDir;
    },
    closeBundle() {
      copyFileSync('node_modules/three/LICENSE', join(outDir, 'three-license.txt'));
      const files = walkFiles(outDir);
      const hash = createHash('sha256');
      for (const rel of files) {
        hash.update(rel);
        hash.update(readFileSync(join(outDir, rel)));
      }
      const cacheName = `pampapura-${hash.digest('hex').slice(0, 12)}`;
      const assets = ['./', ...files];
      const sw = `// Auto-generated offline Service Worker for Scales of Pampapura (GitHub Pages compatible)
const CACHE = ${JSON.stringify(cacheName)};
const ASSETS = ${JSON.stringify(assets, null, 2)};

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(ASSETS.map((p) => new URL(p, self.registration.scope).href)))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('pampapura-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const scope = self.registration.scope;
  if (!req.url.startsWith(scope)) return;

  if (req.mode === 'navigate') {
    const indexUrl = new URL('./index.html', scope).href;
    event.respondWith(
      caches.open(CACHE).then(async (cache) => {
        const hit = await cache.match(indexUrl);
        if (hit) return hit;
        const res = await fetch(req);
        if (res.ok) cache.put(indexUrl, res.clone());
        return res;
      }),
    );
    return;
  }

  event.respondWith(
    caches.open(CACHE).then(async (cache) => {
      const hit = await cache.match(req, { ignoreSearch: false });
      if (hit) return hit;
      const res = await fetch(req);
      if (res.ok && res.type === 'basic') cache.put(req, res.clone());
      return res;
    }),
  );
});
`;
      writeFileSync(join(outDir, 'sw.js'), sw, 'utf8');
    },
  };
}

export default defineConfig({
  base: './', // relative URLs: works on GitHub Pages subpaths, itch.io subfolders, and Electron file://
  build: { target: 'es2022', assetsInlineLimit: 4096, modulePreload: { polyfill: false } },
  plugins: [leanThree(), offlinePwaPlugin()],
});

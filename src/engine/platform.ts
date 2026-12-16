export interface Platform {
  readonly kind: 'web' | 'steam';
  load(key: string): Promise<string | null>;
  save(key: string, json: string): Promise<void>;
  remove(key: string): Promise<void>;
  share(card: { text: string; url: string }): Promise<'shared' | 'copied' | 'failed'>;
  unlock(achievement: string): void;
}

const memStore = new Map<string, string>();

export const webPlatform: Platform = {
  kind: 'web',
  async load(key: string): Promise<string | null> {
    try {
      return localStorage.getItem(key);
    } catch {
      return memStore.get(key) ?? null;
    }
  },
  async save(key: string, json: string): Promise<void> {
    memStore.set(key, json);
    try {
      localStorage.setItem(key, json);
    } catch {
      // Third-party iframe or private browsing fallback
    }
  },
  async remove(key: string): Promise<void> {
    memStore.delete(key);
    try {
      localStorage.removeItem(key);
    } catch {
      // ignore
    }
  },
  async share(card: { text: string; url: string }): Promise<'shared' | 'copied' | 'failed'> {
    const full = `${card.text}\n${card.url}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: 'Scales of Pampapura', text: card.text, url: card.url });
        return 'shared';
      }
    } catch {
      // fall through to clipboard
    }
    try {
      await navigator.clipboard.writeText(full);
      return 'copied';
    } catch {
      return 'failed';
    }
  },
  unlock(_achievement: string) {
    // No-op on web; Steamworks Electron bridge implements this later
  },
};

export function dailySeed(): number {
  const now = new Date();
  return now.getFullYear() * 10000 + (now.getMonth() + 1) * 100 + now.getDate();
}

export function getSeedFromUrl(): number | null {
  const raw = new URLSearchParams(location.search).get('seed');
  if (!raw) return null;
  const n = Number(raw);
  return Number.isFinite(n) && n > 0 ? Math.floor(n) : null;
}

import { KN } from './kn.ts';

/**
 * Two languages, all of it in the bundle: no font, no file and no network call is ever needed.
 * English stays where it is used: t('Trade') takes the English phrase itself as the key. The tables of text.ts and
 * wonders.ts are swapped whole. A phrase or table entry without Kannada does not compile.
 */
export type Lang = 'en' | 'kn';
export type Phrase = keyof typeof KN.ui;
export const parseLang = (raw: string | null): Lang => (raw === 'kn' ? 'kn' : 'en');

/** What a translation of T has to bring: its words. Icons, ids and links stay with the English original. */
export type Words<T> = T extends string ? string
  : T extends readonly (infer U)[] ? readonly Words<U>[]
  : { readonly [K in keyof T as K extends 'icon' | 'mark' | 'services' | 'deeds' | 'category' | 'asiNumber' ? never : K]: Words<T[K]> };

const merge = (en: unknown, kn: unknown): unknown =>
  kn === undefined || typeof en === 'string' ? kn ?? en
  : Array.isArray(en) ? en.map((v, i) => merge(v, (kn as unknown[])[i]))
  : Object.fromEntries(Object.entries(en as object).map(([k, v]) => [k, merge(v, (kn as Record<string, unknown>)[k])]));
/** The English table with every word that `kn` has in its place. */
export const overlay = <T>(en: T, kn: Words<T>) => merge(en, kn) as T;

let current: Lang = 'en';
const tables: ((kn: typeof KN | null) => void)[] = [];
/** A module with tables of its own says here how to swap them. */
export const onLang = (swap: (typeof tables)[number]) => void tables.push(swap);
export const lang = () => current;
export function setLang(next: Lang) {
  current = next;
  for (const swap of tables) swap(next === 'kn' ? KN : null);
  if (typeof document !== 'undefined') document.documentElement.lang = next;
}

/** A phrase in the chosen language, {0} {1} filled in. */
export function t(en: Phrase, ...args: (string | number)[]): string {
  const s: string = current === 'kn' ? KN.ui[en] : en;
  return args.length ? s.replace(/\{(\d)\}/g, (_, i) => String(args[i])) : s;
}
/** The same for a label that comes from the world or the sim; one without Kannada stays as it is. */
export const tx = (label: string): string => (label in KN.ui ? t(label as Phrase) : label);

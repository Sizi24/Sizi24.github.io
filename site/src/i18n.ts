// Drei Sprachen: Deutsch, Englisch, Niederländisch (NL seit 3.12.2026, wie die App ab 1.0.1).
// t(lang, de, en, nl?): Niederländisch kommt aus nl (für Texte mit Zahlen) oder aus src/data/nl.json,
// dort nach dem englischen Text nachgeschlagen. Fehlt ein Eintrag, meldet der Bau „[nl fehlt]“.
import NL from './data/nl.json';
export type Lang = 'de' | 'en' | 'nl';
export const LANGS: Lang[] = ['de', 'en', 'nl'];
export type Trio = Record<Lang, string>;
export const PAIRS: Record<string, Trio> = {
  home: { de: '/', en: '/en/', nl: '/nl/' },
  table: { de: '/checkout-tabelle/', en: '/en/checkout-chart/', nl: '/nl/uitgooitabel/' },
  list: { de: '/checkout-liste/', en: '/en/checkout-list/', nl: '/nl/uitgooilijst/' },
  wissen: { de: '/wissen/', en: '/en/knowledge/', nl: '/nl/kennis/' },
  lexikon: { de: '/wissen/lexikon/', en: '/en/knowledge/glossary/', nl: '/nl/kennis/woordenlijst/' },
  help: { de: '/hilfe/', en: '/hilfe/#en', nl: '/hilfe/#en' },
  privacy: { de: '/datenschutz/', en: '/datenschutz/#en', nl: '/datenschutz/#en' },
  imprint: { de: '/impressum/', en: '/impressum/#en', nl: '/impressum/#en' },
};
/** Checkout-Seite je Rest: /checkout/N/, /en/checkout/N/, /nl/checkout/N/. */
export const coPath = (lang: Lang, n: number | string) => ({ de: '/checkout/', en: '/en/checkout/', nl: '/nl/checkout/' })[lang] + n + '/';
export const coTrio = (n: number | string): Trio => ({ de: coPath('de', n), en: coPath('en', n), nl: coPath('nl', n) });
export const LANG_NAME: Trio = { de: 'Deutsch', en: 'English', nl: 'Nederlands' };
const nl = NL as Record<string, string>;
const missing = new Set<string>();
export const t = (lang: Lang, de: string, en: string, nlText?: string): string => {
  if (lang === 'de') return de;
  if (lang === 'en') return en;
  const v = nlText ?? nl[en];
  if (v == null && !missing.has(en)) { missing.add(en); console.warn('[nl fehlt] ' + JSON.stringify(en)); }
  return v ?? en;
};

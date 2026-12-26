// Wissen aus der App auf der Website (seit 12.2026): 16 Kapitel und das Lexikon, Texte aus src/data/wissen.json
// (erzeugt aus der App mit scripts/WissenDump.swift, gleiche Texte wie im Reiter Wissen).
// Nur die Überschriften (Suchbegriffe), Adressen und Beschreibungen stehen hier, weil sie für die Suche geschrieben sind.
import W from '../data/wissen.json';
import type { Lang, Trio } from '../i18n';
import { SLUG, WISSEN, LEXIKON } from './wissen-adressen.mjs';
export { WISSEN, LEXIKON };

export type Tri = Trio;
export type Board = { parts: string[]; caption: Tri };
export type Lesson = { id: string; title: Tri; body: Tri; why: Tri; boards?: Board[] };
export type Chapter = { id: string; level: string; number: number; title: Tri; subtitle: Tri; goal: Tri; quizCount: number; summary: Tri[]; lessons: Lesson[] };
export type Level = { id: string; number: number; title: Tri; subtitle: Tri };
export type Term = { id: string; term: Tri; text: Tri };

export const LEVELS = W.levels as Level[];
export const CHAPTERS = W.chapters as Chapter[];
export const TERMS = W.glossary as Term[];

/** Überschrift (h1 und Seitentitel) je Kapitel: mit den Wörtern, die Spieler suchen. */
const HEAD: Record<string, Trio> = {
  gear: { de: 'Dartpfeile: Aufbau, Gewicht, Flights und Spitzen', en: 'Darts: parts, weight, flights and points', nl: 'Dartpijlen: opbouw, gewicht, flights en punten' },
  dartboard: { de: 'Dartscheibe aufhängen: Höhe, Abstand, Licht, Pflege', en: 'Hanging a dartboard: height, distance, light, care', nl: 'Dartbord ophangen: hoogte, afstand, licht, onderhoud' },
  player: { de: 'Stand und Griff beim Darts', en: 'Darts stance and grip', nl: 'Stand en grip bij darts' },
  throw: { de: 'Wurftechnik beim Darts: zielen, loslassen, durchziehen', en: 'Darts throwing technique: aim, release, follow through', nl: 'Werptechniek bij darts: mikken, loslaten, doorzwaaien' },
  rules: { de: 'Darts-Regeln einfach erklärt: 501, Double Out, Überwerfen', en: 'Darts rules explained: 501, double out, bust', nl: 'Dartregels uitgelegd: 501, double out, bust' },
  counting: { de: 'Punkte zählen beim Darts: schnell rechnen', en: 'Adding up darts scores fast', nl: 'Scores optellen bij darts: snel rekenen' },
  'first-finishes': { de: 'Darts-Finish verstehen: Doppel, ungerade Reste, Plan B', en: 'Darts finishes explained: doubles, odd scores, plan B', nl: 'Finishes bij darts: dubbels, oneven resten, plan B' },
  slang: { de: 'Darts-Begriffe erklärt: Ton, Madhouse, Bed and Breakfast', en: 'Darts slang explained: ton, madhouse, bed and breakfast', nl: 'Dartstermen uitgelegd: ton, madhouse, bed and breakfast' },
  club: { de: 'Darts im Verein: erster Abend, Schreiben, Liga', en: 'Darts at a club: first night, marking, league', nl: 'Darten bij een club: eerste avond, schrijven, competitie' },
  practice: { de: 'Darts-Training: Übungen, Plan und Doppel', en: 'Darts practice: routines, plan and doubles', nl: 'Darts trainen: oefeningen, plan en dubbels' },
  scoring: { de: 'Darts-Average berechnen und besser scoren', en: 'Darts average: work it out and score more', nl: 'Darts gemiddelde berekenen en beter scoren' },
  setup: { de: 'Checkout planen: Rest stellen, Bogeys meiden', en: 'Planning a checkout: leave a good score, avoid bogeys', nl: 'Uitgooien plannen: goede rest, bogeys vermijden' },
  matchplay: { de: 'Mentaltraining beim Darts: Druck, Tempo, Atmung', en: 'The mental game in darts: pressure, pace, breathing', nl: 'Mentaal sterk darten: druk, tempo, ademhaling' },
  stats: { de: 'Darts-Statistik: Legs, Sätze, Hold, Break, Checkout-Quote', en: 'Darts stats: legs, sets, hold, break, checkout rate', nl: 'Dartstatistiek: legs, sets, hold, break, uitgooipercentage' },
  'pro-world': { de: 'Profi-Darts: PDC, Tour Card, Q-School, Rangliste', en: 'Pro darts: PDC, tour card, Q-School, rankings', nl: 'Profdarten: PDC, tourkaart, Q-School, ranglijst' },
  tournaments: { de: 'Die großen Darts-Turniere: WM, Majors, Premier League', en: 'The big darts tournaments: Worlds, majors, Premier League', nl: 'De grote darttoernooien: WK, majors, Premier League' },
};

export const head = (c: Chapter, lang: Lang) => HEAD[c.id][lang];
export const slug = (c: Chapter, lang: Lang): string => (SLUG as Record<string, Trio>)[c.id][lang];
export const chapterPath = (c: Chapter, lang: Lang) => WISSEN[lang] + slug(c, lang) + '/';
export const chapterTrio = (c: Chapter): Trio => ({ de: chapterPath(c, 'de'), en: chapterPath(c, 'en'), nl: chapterPath(c, 'nl') });
export const chapterBySlug = (lang: Lang, s: string) => CHAPTERS.find((c) => slug(c, lang) === s)!;

// Jede Adresse und Überschrift genau einmal: sonst bricht der Bau ab.
for (const lang of ['de', 'en', 'nl'] as Lang[]) {
  const seen = new Set<string>();
  for (const c of CHAPTERS) {
    if (!HEAD[c.id] || !(SLUG as Record<string, Trio>)[c.id]) throw new Error('Wissen: Überschrift oder Adresse fehlt für ' + c.id);
    if (seen.has(slug(c, lang))) throw new Error('Wissen: Adresse doppelt ' + slug(c, lang));
    seen.add(slug(c, lang));
  }
}

/** Kurzbeschreibung für Google: Zahl der Lektionen und ihre Titel, bis etwa 155 Zeichen. */
export const description = (c: Chapter, lang: Lang) => {
  const n = c.lessons.length;
  const start = ({ de: `${n} kurze Lektionen mit Warum: `, en: `${n} short lessons, each with the why: `, nl: `${n} korte lessen met het waarom: ` })[lang];
  const end = ({ de: '. Gratis von Dardo.', en: '. Free from Dardo.', nl: '. Gratis van Dardo.' })[lang];
  let list = '';
  for (const l of c.lessons) {
    const next = list ? list + ', ' + l.title[lang] : l.title[lang];
    if ((start + next + end).length > 158) break;
    list = next;
  }
  return start + list + end;
};

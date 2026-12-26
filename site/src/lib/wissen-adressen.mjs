// Adressen der Wissen-Seiten, gemeinsam für die Seiten (src/lib/wissen.ts) und die Sitemap (astro.config.mjs).
/** Adresse je Kapitel (ohne Umlaute, kurz, mit Suchwort). */
export const SLUG = {
  gear: { de: 'dartpfeile', en: 'darts-parts-weight', nl: 'dartpijlen' },
  dartboard: { de: 'dartscheibe-aufhaengen', en: 'hanging-a-dartboard', nl: 'dartbord-ophangen' },
  player: { de: 'stand-und-griff', en: 'stance-and-grip', nl: 'stand-en-grip' },
  throw: { de: 'wurftechnik', en: 'throwing-technique', nl: 'werptechniek' },
  rules: { de: 'regeln', en: 'rules', nl: 'regels' },
  counting: { de: 'punkte-zaehlen', en: 'adding-up-scores', nl: 'scores-optellen' },
  'first-finishes': { de: 'finishes', en: 'finishes', nl: 'finishes' },
  slang: { de: 'begriffe', en: 'slang', nl: 'termen' },
  club: { de: 'verein', en: 'club', nl: 'club' },
  practice: { de: 'training', en: 'practice', nl: 'trainen' },
  scoring: { de: 'average', en: 'average', nl: 'gemiddelde' },
  setup: { de: 'checkout-planen', en: 'planning-a-checkout', nl: 'uitgooien-plannen' },
  matchplay: { de: 'mentaltraining', en: 'mental-game', nl: 'mentaal' },
  stats: { de: 'statistik', en: 'stats', nl: 'statistiek' },
  'pro-world': { de: 'profi-darts', en: 'pro-darts', nl: 'profdarten' },
  tournaments: { de: 'turniere', en: 'tournaments', nl: 'toernooien' },
};

export const WISSEN = { de: '/wissen/', en: '/en/knowledge/', nl: '/nl/kennis/' };
export const LEXIKON = { de: '/wissen/lexikon/', en: '/en/knowledge/glossary/', nl: '/nl/kennis/woordenlijst/' };

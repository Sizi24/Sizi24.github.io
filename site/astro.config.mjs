// Dardo-Website: reine statische Seiten, ohne Skripte von fremden Servern, ohne Cookies.
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { SLUG, WISSEN, LEXIKON } from './src/lib/wissen-adressen.mjs';

const SITE = 'https://dardoapp.com';
// Seiten in drei Sprachen wie in src/i18n.ts (nur Seiten mit eigener Adresse je Sprache).
const PAIRS = [['/', '/en/', '/nl/'], [WISSEN.de, WISSEN.en, WISSEN.nl], [LEXIKON.de, LEXIKON.en, LEXIKON.nl],
  ...Object.values(SLUG).map((s) => [WISSEN.de + s.de + '/', WISSEN.en + s.en + '/', WISSEN.nl + s.nl + '/']), ['/checkout-tabelle/', '/en/checkout-chart/', '/nl/uitgooitabel/'], ['/checkout-liste/', '/en/checkout-list/', '/nl/uitgooilijst/']];

export default defineConfig({
  site: SITE,
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'always' },
  integrations: [sitemap({
    filter: (page) => !page.includes('/app/') && !page.includes('/dardo/') && !page.includes('/404'),
    serialize(item) {
      const path = item.url.replace(SITE, '');
      // Checkout-Seiten je Rest: /checkout/N/, /en/checkout/N/ und /nl/checkout/N/.
      const co = path.match(/^(?:\/en|\/nl)?\/checkout\/(\d+)\/$/);
      const pair = co ? ['/checkout/' + co[1] + '/', '/en/checkout/' + co[1] + '/', '/nl/checkout/' + co[1] + '/'] : PAIRS.find((p) => p.includes(path));
      if (pair) item.links = [
        { lang: 'de', url: SITE + pair[0] },
        { lang: 'en', url: SITE + pair[1] },
        { lang: 'nl', url: SITE + pair[2] },
        { lang: 'x-default', url: SITE + pair[1] },
      ];
      return item;
    },
  })],
});

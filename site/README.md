# dardoapp.com: Quelle der Dardo-Website

Astro (statisch), ohne fremde Skripte, Schriften oder Cookies.

- `npm ci && npm run build` baut nach `dist/`.
- `npm run daten -- <Pfad zu CheckoutTable.swift>` holt die Checkout-Wege aus der App (`src/data/checkouts.json`), damit Website und App gleich sind.
- Checkout-Seiten `/checkout/N/` und `/en/checkout/N/` (2 bis 170): Inhalt aus `src/data/why.json` (Warum, Einfache, weitere Wege, Bogey-Plan), erzeugt aus der App-Logik mit `scripts/WarumDump.swift` (Anleitung oben in der Datei). Nach jeder Änderung an Wegen oder Erklärungen in der App zusammen mit `npm run daten` neu erzeugen.
- Wissen-Seiten `/wissen/`, `/en/knowledge/`, `/nl/kennis/` (16 Kapitel und Lexikon): Texte aus `src/data/wissen.json`, erzeugt aus der App mit `scripts/WissenDump.swift` (Anleitung oben in der Datei). Überschriften mit Suchwörtern in `src/lib/wissen.ts`, Adressen in `src/lib/wissen-adressen.mjs`. Nach Änderungen am Wissen in der App neu erzeugen.
- Starttag: `IOS_LIVE` / `ANDROID_LIVE` in `src/config.ts` auf `true`.
- Veröffentlichen: Inhalt von `dist/` auf `main` (mit Datei `CNAME` = `dardoapp.com`). Erst beim Umschalten.

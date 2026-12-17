# AGENTS.md — muntthee.nl

Dit bestand is de enige bron voor werkafspraken, architectuur en status. `CLAUDE.md` verwijst hiernaar. Lees het voor elke taak.

## Wat is dit

Nederlandstalige affiliate-gids over muntthee en kruidenthee, met theepotten, glazen en planten eromheen. Verdient via het bol.com-partnerprogramma. Muntthee.nl is de **pilot**: als deze site rendeert, gebruiken we dezelfde aanpak voor andere sites. Daarom is site-specifiek en generiek gescheiden (zie Mappen).

Status: opnieuw begonnen in december 2026. De oude code staat op de branch `v1` (de oude `main`). Site is **niet live** en staat op `noindex`.

De mens (Stijn) is eindredacteur: elke wijziging gaat via een PR die hij merget.

## Besluiten

- Alles draait binnen Claude (Projects en Schedules). Geen n8n, geen Airtable. Keywords, clusters en planning zijn bestanden in de repo of GitHub issues.
- Site: Nuxt 4 met Nuxt Content, volledig statisch (prerender). Geen Nuxt UI: **shadcn-vue** met Tailwind 4 en ons eigen thema.
- Affiliate: alleen bol.com. Eigen subsitecode aanvragen zodra er 6–10 goede pagina's staan. Subsitecode 1489097 (van een andere site) is alleen voor een niet-publieke testomgeving. Zie `.env.example`.
- Productkaarten: prijs en voorraad worden bij de build opgehaald en elke dag via een schedule opnieuw gebouwd. De kaart toont "Prijs en voorraad per [datum]" en de knop "Actuele prijs bij bol". Prijzen in lopende tekst vermijden.
- Scope: muntthee als kern, accessoires eromheen. URL-structuur: `/muntthee/` (kern), `/accessoires/`, `/beste/`, `/vergelijk/`. Geen losse `/reviews/`.
- Reviews: eerlijk "op basis van onderzoek" (specificaties en ervaringen van kopers). Nooit "getest" of "geproefd" zolang dat niet echt gebeurd is. Pagina "Hoe wij werken" legt methode, AI-inzet en eindredactie uit.
- Gezondheid: alleen met bron en vaste disclaimer, nooit genezing, nooit "helpt tegen". Harde regels staan in `.claude/skills/affiliate-content-rules/`.
- Keyworddata: DataForSEO. Search Console zodra de site live is. Geen Ahrefs of Semrush.
- Poort voor content is **toegevoegde waarde per pagina** (veld `ownContribution`), niet "AI of niet". Elke site krijgt eigen teksten; nooit dezelfde artikelen over meerdere sites hergebruiken.
- Evaluatie na ongeveer zes maanden, met vooraf afgesproken criteria, voordat we opschalen naar meer sites.
- Budget: zo laag mogelijk. Voorstel (nog niet bevestigd): eenmalig €25–50 research, daarna ongeveer €10 per maand.
- Commissie (bol, per 1 okt 2026, excl. btw): rekenen met 8% voor thee en keukenspullen, 6% voor planten, 4% als voorzichtige ondergrens. Categorie-indeling is een inschatting; controleer in het partnerdashboard.

## Mappen

```
app/                      Site-specifiek: pagina's, layouts, data/navigation.ts (menu, footer), site.css (3 kleuren + 2 fonts), app.config.ts (teksten vaste blokken)
content/                  Artikelen (Markdown/MDC): muntthee/, accessoires/, beste/, vergelijk/
layers/affiliate/         GENERIEK deel, auto-registered Nuxt layer (gaat mee naar site 2)
  nuxt.config.ts          modules, Tailwind, shadcn, runtimeConfig
  content-schema.ts       frontmatter van artikelen (zod)
  app/assets/css/affiliate.css   thema-mapping naar shadcn-variabelen
  app/lib/utils.ts        cn()
  app/components/ui/      shadcn-vue componenten (Button, Badge; meer zodra ze nodig zijn)
  app/components/         SiteHeader (megamenu + MobileMenu), SiteFooter, ProductCard, TypeBadge
  app/components/content/ MDC-componenten voor artikelen: BolCard, AffiliateNotice, HowWeAssess, HealthNote, Callout
  app/types/, app/utils/  Navigatie- en producttypes, EAN-controle, bol-link, prijs- en datumopmaak
  app/app.config.ts       Standaardteksten van de vaste blokken (site overschrijft ze)
public/                   statische bestanden
server/                   alleen site-specifieke server-code, voorlopig leeg
.claude/skills/           regels en templates per paginatype
content.config.ts         collectie `articles`, gebruikt het schema uit de layer
components.json           shadcn-vue configuratie (wijst naar de layer)
```

Regel: staat iets in `layers/affiliate/`, dan mag er geen muntthee-specifieke waarde in. Pas bij site 2 extraheren we de layer naar een eigen pakket.

## Thema en design

- Bron: design system "muntthee.nl" (https://claude.ai/artifact/VrqxtxRL2y1qsT4BSiSHE7) en het design (https://claude.ai/artifact/48G2bpR6NHKKmRwcTphCef). Noem dat design system expliciet; de standaard van de organisatie is een ander merk.
- Thema = drie kleuren en twee fonts in `app/assets/css/site.css`: `--site-paper`, `--site-primary`, `--site-cta`, `--site-font-display`, `--site-font-body`. De rest wordt afgeleid in `layers/affiliate/app/assets/css/affiliate.css`.
- `cta` (honing) is **alleen** voor de koopknop in de productkaart.
- Fonts (Fraunces en Figtree) zijn zelf gehost via `@fontsource-variable/*`, niet van een CDN.
- Wijzig je een token, houd dan het design system (`tokens.json`) en deze CSS gelijk.

## Naamgeving

Code, bestandsnamen en frontmatter-sleutels in het Engels (vakterm). Content en URL-slugs in het Nederlands. Paginatypen in de frontmatter: `best-of`, `comparison`, `buyers-guide`, `explainer`. Vakterm onduidelijk? Zie de glossary in de toets: https://claude.ai/artifact/RRxbPPXn1vL66xU1hWd8R8.

## Werkwijze

Pipeline (naar het voorbeeld van wiegeeftwat.nl):

1. **Planner** (schedule): maakt uit keyword-analyse en clusters GitHub issues met een content brief (zoekwoord, intentie uit de SERP, producten met EAN, eigen invalshoek, cluster).
2. **Writer** (schedule): pakt een issue op, schrijft het artikel volgens de skill van het paginatype en opent een PR.
3. **Checker** (schedule): toetst de PR eerst met vaste controles (gates: geldige EAN, werkende links, verboden zinnen, volledige frontmatter, bron bij gezondheid), daarna met de rubric uit de skills. Maker en checker zijn niet dezelfde run.
4. **Stijn merget.** Eerste maand altijd handmatig. Tempo: 2–3 artikelen per week.
5. **Onderhoud** (schedules): dode links, verouderde producten en prijzen, uitverkochte producten.

Werkafspraken:

- Klein beginnen. Elke codewijziging via een PR. Kies de eenvoudige oplossing boven de slimme.
- Niets onomkeerbaars zonder akkoord van Stijn: live publiceren, verwijderen, kosten maken, de site indexeerbaar maken.
- Eerlijk en behulpzaam voor de lezer; de lezer komt eerst, de affiliate links daarna. Verzin geen feiten, prijzen of productclaims. Onbekende waarden blijven een placeholder in blokhaken: `[prijs]`, `[Merk]`, `[datum]`.
- Content in het Nederlands, "je" en "jij", rustig en concreet.

## Skills (`.claude/skills/`)

- `affiliate-content-rules`: harde regels voor elk artikel (eerlijkheid, gezondheid, affiliate, claims, stijl). Eerst lezen.
- `article-best-x`, `article-comparison`, `article-buyers-guide`, `article-explainer`: opbouw, verplichte blokken en checklist per paginatype.

## Commando's

```bash
pnpm install
pnpm dev
pnpm generate     # volledig statische build naar .output/public
pnpm typecheck
```

Node 22 of nieuwer. Kopieer `.env.example` naar `.env` voor de bol-gegevens.

## Status en volgende stappen

Gedaan: schone Nuxt 4-basis, layer, thema, frontmatter-schema, regels en templates, en de basiscomponenten (header met megamenu en mobiele lade, footer, productkaart `::bol-card`, `::affiliate-notice`, `::how-we-assess`, `::health-note`, `::callout`, TypeBadge). Alle componenten staan op de testpagina `/componenten` (noindex, niet in de sitemap; verwijderen of afschermen voor livegang).

Nog niet gebouwd (volgende PR's, klein en apart):

1. Pagina's: homepage, categoriepagina's, artikelpagina met de catch-all route naar de collectie `articles`, ArtikelKaart, zoeken (de zoekknop staat bewust nog niet in het menu), "Over ons". Het menu linkt al naar pagina's die nog niet bestaan; `nitro.prerender.ignore` in `nuxt.config.ts` laat de build daarom slagen. Haal een regel weg zodra de pagina er is.
2. bol Catalog API bij build: productdata per EAN ophalen en cachen. Eerst de API-voorwaarden (art. 3.7, opslaan van data) nalopen.
3. Pagina "Hoe wij werken" en een vaste pagina over affiliate-vermelding.
4. Keyword-analyse (DataForSEO), clusters en de planner-schedule.
5. Checker: de rubric staat in `affiliate-content-rules`; de vaste controles (gates) nog als script bouwen.
6. Aanvragen van een eigen bol-subsitecode, als er genoeg goede pagina's staan.

Techniek-notities:

- De shadcn-vue CLI kan in de Claude-sandbox het register (shadcn-vue.com) niet bereiken. Button en Badge zijn handmatig overgenomen uit de `new-york-v4` bron op GitHub (`unovue/shadcn-vue`, `apps/v4/registry/new-york-v4/ui`), met relatieve imports en aanpassingen aan het design (pilvorm, 44px, tekst minimaal 14px). Doe dat voor nieuwe componenten ook zo, of draai de CLI lokaal.
- Nuxt zet de Vite-root op `app/`. De layer geeft Tailwind daarom met `@source` in `affiliate.css` aan dat hij zijn eigen componenten moet scannen. Zonder die regel ontbreken alle klassen uit de layer.
- MDC-componenten voor artikelen staan in `components/content/` (ook in de layer). Alleen daar vindt `::naam` ze via Nuxt Content.
- Omgevingsvariabelen heten `NUXT_BOL_CLIENT_ID`, `NUXT_BOL_CLIENT_SECRET` en `NUXT_PUBLIC_BOL_SITE_CODE` (zie `.env.example`). Zonder subsitecode wijst de kaart naar een gewone bol-zoekpagina op EAN, zonder tracking.
- Het formaat van de partnerlink (`bolAffiliateUrl` in `app/utils/bol.ts`) is nog niet tegen het partnerdashboard gecontroleerd.

Open punten: budget bevestigen, categorie-indeling commissie controleren bij bol, bol API-voorwaarden art. 3.7.

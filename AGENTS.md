# AGENTS.md — muntthee.nl

Dit bestand is de enige bron voor werkafspraken, architectuur en status. `CLAUDE.md` verwijst hiernaar. Lees het voor elke taak.

## Wat is dit

Nederlandstalige affiliate-gids over muntthee en kruidenthee, met theepotten, glazen en planten eromheen. Verdient via het bol.com-partnerprogramma. Muntthee.nl is de **pilot**: als deze site rendeert, gebruiken we dezelfde aanpak voor andere sites. Daarom is site-specifiek en generiek gescheiden (zie Mappen).

Status: opnieuw begonnen in december 2026. De oude code staat op de branch `v1` (de oude `main`). Site is **niet live** en staat op `noindex`.

De mens (Stijn) is eindredacteur: elke wijziging gaat via een PR die hij merget.

## Besluiten

- Alles draait binnen Claude (Projects en Schedules). Geen n8n, geen Airtable. Keywords, clusters en planning zijn bestanden in de repo of GitHub issues.
- Site: Nuxt 4 met Nuxt Content, volledig statisch (prerender). Geen Nuxt UI: **shadcn-vue** met Tailwind 4 en ons eigen thema.
- Iconen: **Lucide** via `@lucide/vue`, zoals shadcn-vue dat doet (`iconLibrary: "lucide"` in `components.json`). Importeer per component (`import { SearchIcon } from '@lucide/vue'`, met het achtervoegsel `Icon` zoals in de shadcn-vue-voorbeelden) en geef maat en lijndikte mee (`class="size-5" :stroke-width="1.8"`). Merk- en illustratiewerk (logo, `HeroPlate`, plant op de 404, `CategoryIcon`) blijft eigen SVG.
- Affiliate: alleen bol.com. Eigen subsitecode van muntthee.nl: 1572156 (sinds 18 dec 2026, geen geheim: zit in elke partnerlink). Subsitecode 1489097 (van een andere site) is alleen voor een niet-publieke testomgeving. Zie `.env.example`.
- Productkaarten: prijs en voorraad worden bij de build opgehaald en elke dag via een schedule opnieuw gebouwd. Stijn (18 dec) laat dat zo, ook al eist affiliate art. 3.6 strikt dat prijzen "op ieder moment" kloppen; datum op de kaart en de knop "Actuele prijs bij bol" zijn de maatregel. De kaart toont "Prijs en voorraad per [datum]" en de knop "Actuele prijs bij bol". Prijzen in lopende tekst vermijden.
- Scope: muntthee als kern, accessoires eromheen. URL-structuur: `/muntthee/` (kern), `/accessoires/`, `/beste/`, `/vergelijk/`, met onderwerpen als `/muntthee/soorten-munt/`. Overzichten: `/koopgidsen/` (alle koopgidsen, waar ze ook staan) en `/zoeken/`. Vaste pagina: `/over-ons/`. Geen losse `/reviews/`. Alle interne links eindigen op een slash.
- Reviews: eerlijk "op basis van onderzoek" (specificaties en ervaringen van kopers). Nooit "getest" of "geproefd" zolang dat niet echt gebeurd is. Pagina "Over ons" is kort: "wij" en "de redactie", geen persoonsnamen, geen verzonnen auteur, geen AI-blok (Stijn, 17 dec). Ze legt uit hoe we kiezen (`#hoe-we-kiezen`) en hoe we verdienen (`#geld-verdienen`).
- Gezondheid: alleen met bron en vaste disclaimer, nooit genezing, nooit "helpt tegen". Harde regels staan in `.claude/skills/affiliate-content-rules/`.
- Keyworddata: SE Ranking (Data API via de MCP-connector, abonnement van Stijn), DataForSEO alleen als SE Ranking iets mist. Search Console zodra de site live is. Geen Ahrefs of Semrush.
- Poort voor content is **toegevoegde waarde per pagina** (veld `ownContribution`), niet "AI of niet". Elke site krijgt eigen teksten; nooit dezelfde artikelen over meerdere sites hergebruiken.
- Evaluatie na ongeveer zes maanden, met vooraf afgesproken criteria, voordat we opschalen naar meer sites.
- Budget: zo laag mogelijk. Voorstel (nog niet bevestigd): eenmalig €25–50 research, daarna ongeveer €10 per maand.
- Commissie (bol, per 1 okt 2026, excl. btw): rekenen met 8% voor thee en keukenspullen, 6% voor planten, 4% als voorzichtige ondergrens. Categorie-indeling is een inschatting; controleer in het partnerdashboard.

## Mappen

```
app/                      Site-specifiek: pagina's, layouts, error.vue (404), data/navigation.ts (menu, footer), data/categories.ts (teksten categoriepagina's), site.css (3 kleuren + 2 fonts), app.config.ts (teksten vaste blokken)
  pages/[...slug].vue     Eén route voor artikelen, rubrieken en onderwerpen (artikel eerst, dan navigatie, anders 404)
content/                  Artikelen (Markdown/MDC): muntthee/, accessoires/, beste/, vergelijk/
layers/affiliate/         GENERIEK deel, auto-registered Nuxt layer (gaat mee naar site 2)
  nuxt.config.ts          modules, Tailwind, shadcn, runtimeConfig, hook voor berekende velden, rehype-plugin voor tabellen
  content-schema.ts       frontmatter van artikelen (zod)
  build/                  draait bij de build: berekende velden (computed-fields.ts), tabellen (rijkoppen en data-label voor mobiel)
  server/routes/          search-index.json, bij de build gemaakt voor de zoekpagina
  app/assets/css/affiliate.css   thema-mapping naar shadcn-variabelen
  app/lib/utils.ts        cn()
  app/components/ui/      shadcn-vue componenten (Button, Badge; meer zodra ze nodig zijn)
  app/components/         SiteHeader (megamenu + MobileMenu), SiteFooter, ProductCard, TypeBadge, ArticleLayout, ArticleToc,
                          ArticleCard (ArtikelKaart), ArticleListPage (categorie en overzicht), Breadcrumbs, ChipLink, SearchField
  app/components/content/ MDC-componenten voor artikelen: BolCard, AffiliateNotice, HowWeAssess, HealthNote, Callout,
                          ShortAnswer, KeyPoints, Steps, ChipList, RelatedLink, OptionCards/OptionCard
  app/composables/        useArticles (alle artikelen zonder tekst, gedeeld), withArticles (menu aanvullen uit content)
  app/types/, app/utils/  Navigatie-, artikel- en producttypes, paginatype-config, inhoudsopgave, zoeken, EAN-controle, bol-link, opmaak
  app/app.config.ts       Standaardteksten van de vaste blokken (site overschrijft ze)
public/                   statische bestanden
server/                   alleen site-specifieke server-code, voorlopig leeg
data/                     Keyword-analyse en planning als JSON (zie Keyworddata): meta, clusters, pages, keywords, planning
scripts/                  check-keyword-data.mjs controleert data/ op verwijzingen en regels; plan-issues.mjs is de planner (briefs en issues uit data/)
dashboard/                Privé dashboard (Claude-artifact, zie Dashboard): index.html (leest live via GitHub) en build-data.mjs (momentopname data.json)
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

1. **Planner** (schedule, skill `content-planner`, script `scripts/plan-issues.mjs`): maakt uit keyword-analyse en clusters GitHub issues met een content brief (zoekwoord, intentie uit de SERP, producten met EAN, eigen invalshoek, cluster, interne links). De planner controleert de SERP per pagina, het script bouwt de brief en weigert een issue zonder SERP-samenvatting of (bij een beste-lijst) zonder drie producten met geldige EAN. Een pagina krijgt hooguit één issue (marker `<!-- planner:page-id=… -->`). Na het aanmaken zet het script `status: issue-open` en `issue` in `data/pages.json`; die wijziging gaat in een kleine PR.
2. **Schrijver** (schedule, skill `content-writer`): pakt een issue met label `content-brief`, schrijft het artikel volgens de skill van het paginatype en opent een PR. Zijn laatste stap is het label `klaar-voor-redactie`.
3. **Redacteur** (schedule, skill `content-editor`): start op dat label, toetst de PR eerst met vaste controles (gates: geldige EAN, werkende links, verboden zinnen, volledige frontmatter, bron bij gezondheid), daarna met de rubric uit de skills. Hij meldt het oordeel in één reactie en zet `editor-ok` of `editor-wijzigingen`; hij past niets aan. Maker en checker zijn niet dezelfde run.
4. **Stijn merget.** Eerste maand altijd handmatig. Tempo: 2–3 artikelen per week.
5. **Onderhoud**: de contentbeheerder (schedule, skill `content-maintenance`) controleert wekelijks producten, links en verouderde artikelen en meldt dat in een issue met label `onderhoud`. Ontbrekende interne links voegt hij zelf toe in een kleine PR die de redacteur toetst. De dagelijkse rebuild voor bol-prijzen is geen Claude-run maar een GitHub Action met een Vercel deploy hook (nog te bouwen, pas aan bij livegang).

Werkafspraken:

- Klein beginnen. Elke codewijziging via een PR. Kies de eenvoudige oplossing boven de slimme.
- Niets onomkeerbaars zonder akkoord van Stijn: live publiceren, verwijderen, kosten maken, de site indexeerbaar maken.
- Eerlijk en behulpzaam voor de lezer; de lezer komt eerst, de affiliate links daarna. Verzin geen feiten, prijzen of productclaims. Onbekende waarden blijven een placeholder in blokhaken: `[prijs]`, `[Merk]`, `[datum]`.
- Content in het Nederlands, "je" en "jij", rustig en concreet.

## Schedules en labels

Elke schedule heeft een dunne prompt ("haal de laatste main op, lees `AGENTS.md`, volg de skill"); het gedrag staat in de skill, zodat het met een PR aan te passen is. GitHub-triggers kunnen niet in projectschedules: de schrijver en de redacteur staan als gewone routines (claude.ai/code/routines), door Stijn gemaakt en aan of uit gezet. Branchnamen doen er niet toe, alles loopt via labels:

| Label | Op | Gezet door | Betekenis |
| --- | --- | --- | --- |
| `content-brief` | issue | planner | brief; start de schrijver (trigger: issue opened met dit label) |
| `writer-bezig` | issue | schrijver | voorkomt dubbel werk tussen event-run en vangnet-run |
| `artikel`, `gezondheid` | PR | schrijver | artikel-PR; `gezondheid` bij `health: true` |
| `klaar-voor-redactie` | PR | schrijver (laatste stap) of Stijn | start de redacteur (trigger: pull request labeled); de redacteur haalt het weg |
| `editor-ok`, `editor-wijzigingen` | PR | redacteur | oordeel; altijd precies één van de twee |
| `onderhoud` | issue | beheerder | bevindingen van de weekrun |

De redacteur geeft een reactie en labels, geen review (de PR's lopen onder Stijns eigen account, dan weigert GitHub goed- of afkeuren). Schrijver en redacteur hebben ook een dagelijkse vangnet-run op werkdagen voor gemiste events. Een nieuwe toetsing van een PR vraag je aan door `klaar-voor-redactie` opnieuw op de PR te zetten.

## Skills (`.claude/skills/`)

- `affiliate-content-rules`: harde regels voor elk artikel (eerlijkheid, gezondheid, affiliate, claims, stijl). Eerst lezen.
- `content-planner`: de planner-run (SERP-controle, producten, bronnen, issues aanmaken).
- `content-writer`: de schrijver-run (één issue uitwerken tot een artikel-PR).
- `content-editor`: de redacteur-run (artikel-PR toetsen aan gates en rubric, melden, niets aanpassen).
- `content-maintenance`: de wekelijkse onderhoudsrun (producten, links, veroudering, issue met bevindingen; PR met ontbrekende interne links).
- `article-best-x`, `article-comparison`, `article-buyers-guide`, `article-explainer`: opbouw, verplichte blokken en checklist per paginatype.

## Commando's

```bash
pnpm install
pnpm dev
pnpm generate     # volledig statische build naar .output/public
pnpm typecheck
node scripts/check-keyword-data.mjs   # controle van data/*.json
node scripts/plan-issues.mjs          # planner, droge run: toont de briefs voor de komende week (zie skill content-planner)
node dashboard/build-data.mjs         # momentopname data.json voor het dashboard, naar dashboard/out/ (zie Dashboard)
```

Node 22 of nieuwer. Kopieer `.env.example` naar `.env` voor de bol-gegevens. Vercel bouwt met `pnpm generate` (`vercel.json`): zonder dat draait `nuxt build` de site als serverless (SSR) in plaats van statisch, en dan belt elke paginaweergave bol en is `/api/bol/…` openbaar bereikbaar.

## Status en volgende stappen

Gedaan: schone Nuxt 4-basis, layer, thema, frontmatter-schema, regels en templates, de basiscomponenten (header met megamenu en mobiele lade, footer, productkaart `::bol-card`, `::affiliate-notice`, `::how-we-assess`, `::health-note`, `::callout`, TypeBadge) en alle pagina's uit het design: homepage, rubrieken en onderwerpen, overzichten (beste lijsten, vergelijkingen, koopgidsen), de artikelpagina voor alle vier de typen met inhoudsopgave, Over ons, zoeken (met en zonder resultaat) en 404. De sectie `/kruidenthee/` staat in de navigatie (drie onderwerpen: `soorten-en-verschillen`, `per-kruid`, `kopen-en-zetten`; `category` in `data/pages.json` volgt die indeling). Het megamenu toont het artikel met `featured: true` (anders Over ons); het mobiele menu krijgt per onderwerp de artikelen uit de content. De testpagina `/componenten` (noindex, niet in de sitemap) verwijderen of afschermen voor livegang.

Drie **voorbeeldartikelen** met placeholders (frontmatter `example: true`, met een gele melding bovenaan): `content/beste/beste-muntthee.md`, `content/vergelijk/losse-munt-of-builtjes.md`, `content/muntthee/muntthee-kopen.md`. Het vierde voorbeeld (`verse-muntthee-zetten`) is vervangen door het echte artikel (18 dec 2026). Ze gebruiken nep-EAN's (`0000000000017` enz.). Verwijderen of vervangen voor livegang; daarna ook de paden in `app/data/categories.ts` (`featured`, `cta`) nalopen.

Nog niet gebouwd (volgende PR's, klein en apart):

1. bol Catalog API bij build: gebouwd (zie Techniek-notities), maar nog niet tegen de echte API geprobeerd zolang `NUXT_BOL_CLIENT_ID` en `NUXT_BOL_CLIENT_SECRET` niet in de omgeving staan. Daarna: eerste echte run controleren (prijsveld en voorraad).
2. De planner is gebouwd (skill `content-planner`, `scripts/plan-issues.mjs`). Nog te doen: de schedule zelf aanmaken, met akkoord van Stijn, en de bron van de EAN's (kandidaat-EAN's komen uit `node --env-file=.env scripts/bol-lookup.mjs --search "…"`, zodra de bol-gegevens er zijn).
3. Checker: de rubric staat in `affiliate-content-rules`; de vaste controles (gates) nog als script bouwen.
4. Eigen bol-subsitecode (1572156) in `NUXT_PUBLIC_BOL_SITE_CODE` zetten in Vercel en het partnerlinkformaat controleren in het partnerdashboard.
5. Paginering van overzichten, pas als een lijst boven ongeveer 24 artikelen komt. Eerst lange lijsten opsplitsen in onderwerpen. Dan statische pad-URL's (`/beste/pagina/2/`, geen `?pagina=`): pagina 2 en verder met eigen canonical, zonder noindex, niet in de sitemap, intro alleen op pagina 1.
6. Afbeeldingen, zie Afbeeldingen hieronder.
7. Redactieteksten buiten de artikelen (Over ons, intro's van rubrieken in `app/data/categories.ts`) eventueel naar een collectie `pages` in `content/pages/`, zodat ze zonder Vue te wijzigen zijn. Pas doen als die teksten vaak veranderen. Homepage en overzichten blijven in code: ze bestaan vooral uit lijsten uit de artikelen, en `content/` is het terrein van de writer (één streng schema, getoetst door de checker).

Techniek-notities:

- Berekende velden: de hook `content:file:afterParse` (in `layers/affiliate/nuxt.config.ts`, logica in `build/computed-fields.ts`) vult uit de tekst `readingTime`, `wordCount`, `bolEans` (EAN's uit alle `::bol-card`-blokken) en `internalLinks` (interne `a`-links en `::related-link{to}`, zonder anker). Ze staan in het schema en worden dus opgeslagen en selecteerbaar met `queryCollection`. Nooit zelf invullen in de frontmatter. Bedoeld voor de prijs-ophaler, de checker (komt `bolEans` overeen met `products`? bestaan de `internalLinks`?) en gerelateerde artikelen. Alleen waarden die uit de tekst volgen: **datums horen in de frontmatter** (`publishedAt`, `updatedAt`, ingevuld in de PR door writer en onderhouds-checker). Een hook die een datum verzint (bestandstijd, `new Date()`) levert bij elke build en checkout een andere waarde. Transformers hebben we niet nodig (alleen voor eigen bestandsformaten).
- De shadcn-vue CLI kan in de Claude-sandbox het register (shadcn-vue.com) niet bereiken. Button en Badge zijn handmatig overgenomen uit de `new-york-v4` bron op GitHub (`unovue/shadcn-vue`, `apps/v4/registry/new-york-v4/ui`), met relatieve imports en aanpassingen aan het design (pilvorm, 44px, tekst minimaal 14px). Doe dat voor nieuwe componenten ook zo, of draai de CLI lokaal.
- Nuxt zet de Vite-root op `app/`. De layer geeft Tailwind daarom met `@source` in `affiliate.css` aan dat hij zijn eigen componenten moet scannen. Zonder die regel ontbreken alle klassen uit de layer.
- MDC-componenten voor artikelen staan in `components/content/` (ook in de layer). Alleen daar vindt `::naam` ze via Nuxt Content.
- Omgevingsvariabelen heten `NUXT_BOL_CLIENT_ID`, `NUXT_BOL_CLIENT_SECRET` en `NUXT_PUBLIC_BOL_SITE_CODE` (zie `.env.example`). Zonder subsitecode wijst de kaart naar een gewone bol-zoekpagina op EAN, zonder tracking.
- bol Catalog API: `layers/affiliate/server/utils/bol-catalog.ts` (token cachen, `GET /products/{ean}` met naam, foto en aanbod; maximaal 2 aanroepen tegelijk, herhaling bij 429, één aanroep per EAN per build). De route `server/api/bol/[ean].get.ts` wordt bij de prerender aangeroepen door `useBolProduct`; de data komt in de payload van de pagina, de browser belt bol niet. Voorwaarden (affiliate.bol.com/nl/algemene-voorwaarden, API-gebruikersvoorwaarden): opslaan mag (art. 3.11, met 3.7), maar prijs en voorraad moeten kloppen met bol (3.7, affiliate 3.6); op de plek waar we de data tonen moet staan dat die van bol komt (API 3.1: de kaart zegt dat); geen bol-reviewdata zonder vermelding (affiliate 3.8 w: daarom tonen we geen beoordelingen); geen 'bol' in de URL. Limiet: 10 aanroepen per seconde per endpoint. Er wordt niets in de repo of op schijf opgeslagen; de afbeelding is de bol-URL. Zonder gegevens of bij een 404 toont de kaart placeholders; bij andere fouten faalt de build, zodat de vorige versie blijft staan in plaats van een verkeerde prijs. `scripts/bol-lookup.mjs` zoekt EAN's en controleert productdata vanaf de opdrachtregel.
- Het formaat van de partnerlink (`bolAffiliateUrl` in `app/utils/bol.ts`) is nog niet tegen het partnerdashboard gecontroleerd.
- Interne links zijn net zo belangrijk als de tekst (regels in `affiliate-content-rules` 4a): de schrijver koppelt elke nieuwe pagina terug vanuit bestaande artikelen, de beheerder vult wekelijks aan wat ontbreekt. Externe links in artikelen krijgen bij de build `rel="nofollow noopener"` (rehype-plugin `layers/affiliate/build/external-links.ts`); affiliate-links houden `sponsored nofollow` uit de componenten.
- Blokhaken in Markdown: MDC leest `[tekst]` als syntax en laat de haken weg. Schrijf een placeholder in de tekst als `\[prijs\]`. In attributen (`::health-note{source="[bron]"}`) en in de frontmatter hoeft dat niet.
- Geef een MDC-component nooit de naam van een HTML-element: `::summary` werd een `<summary>` (daarom heet het blok `::short-answer`).
- Een artikel hoort bij een rubriek via zijn map, of via `category` in de frontmatter (pad van een rubriek of onderwerp uit de navigatie). Een artikel mag niet hetzelfde pad hebben als een onderwerp (`/muntthee/verse-munt-zetten/` is een onderwerp; het artikel heet daarom `verse-muntthee-zetten`).
- De inhoudsopgave komt uit de tekst zelf: alle h2's plus de blokken met een eigen kop (`::how-we-assess`, `::health-note`, zie `tocBlocks`).
- Zoeken is statisch: `/search-index.json` wordt bij de build gemaakt en de zoekpagina zoekt in de browser. Zonder zoekopdracht toont `/zoeken/` alle artikelen (ook de bestemming van "Alle artikelen" op de homepage).

## Keyworddata (`data/`)

Eerste keyword-analyse van 18 dec 2026 (SE Ranking, Google.nl, NL). De repo is de bron; het dashboard leest alleen. Vijf bestanden:

- `meta.json`: bron, markt, definities, wat is gecontroleerd en wat niet, open beslissingen.
- `clusters.json`: 10 clusters (hub-and-spoke; kruidenthee is op 18 dec toegevoegd), met pijler, spokes en totaalvolume. Elk cluster hoort bij een onderwerp uit de navigatie (`hubPath`).
- `pages.json`: één record per geplande pagina: type, pad, werktitel, `category`, intentie (`intentBasis`: `serp` of `keyword`), hoofdzoekwoord, volume, moeilijkheid, `health`, `commercialFit`, `priority`, `status`, `plannedWeek`, voorstel voor `ownContribution`. Een voorbeeldartikel dat vervangen wordt staat in `replacesExample`.
- `keywords.json`: alle keywords met volume, moeilijkheid, cpc en intentie, gekoppeld aan een pagina (`pageId`, `kind`: primary, variant, related, head, skipped). Bewust niet gekozen keywords hebben een `skipReason`.
- `planning.json`: weken (maandag) met 2 tot 3 pagina's, de ongeplande rest, en `launch`: het eerste moment waarop de inhoud genoeg is om live te gaan (na week 7, 21 pagina's, alle onderwerpen gedekt, voorbeeldartikelen vervangen). Of en wanneer de site live gaat beslist Stijn.

Regels: het volume van een pagina is het primaire keyword plus de `related`-keywords; varianten tellen niet mee (voorzichtige ondergrens). `status` loopt `idea`, `planned`, `issue-open`, `pr-open`, `merged`, `live`. Alleen de SERP's van `muntthee`, `theepot glas` en `muntplant kopen` zijn bekeken bij de analyse; de planner controleert de SERP per pagina bij het maken van het issue en meldt in het issue als de intentie afwijkt (de writer volgt dan de SERP). Zodra een pagina een issue heeft, staat het issuenummer in `issue`. Het veld `ownContribution` in `pages.json` is een voorstel, geen tekst voor de frontmatter. Draai na elke wijziging `node scripts/check-keyword-data.mjs`.

## Afbeeldingen (voorstel, nog niet besloten)

Google toont afbeeldingen graag bij pagina's en gebruikt ze in zoekresultaten en Discover; ze helpen dus, maar alleen echt bijpassende afbeeldingen met een goede alt-tekst.

- **Productfoto's**: komen uit de bol Catalog API bij de build, in de productkaart. Alt-tekst is de productnaam. Voorwaarden nagelopen (zie Techniek-notities): we tonen de bol-URL van de afbeelding. Zelf hosten laten we zo; de voorwaarden zeggen niets over afbeeldingen apart (API art. 3.2: rechten blijven bij de rechthebbenden).
- **Per artikel één eigen beeld** in de stijl van het design (botanische plaat, eigen SVG of WebP), ook als `og:image`. Geen stockfoto's en geen foto's die doen alsof we iets getest hebben ("op basis van onderzoek", zie Besluiten).
- **Techniek**: frontmatter-veld `image` met `src` en `alt` (verplicht, door de checker getoetst), `@nuxt/image` met formaten WebP of AVIF en `srcset`, vaste breedte en hoogte tegen layoutverschuiving, `loading="lazy"` behalve voor het hoofdbeeld, beschrijvende bestandsnamen.
- **Open**: wie maakt de eigen beelden (Claude als SVG, of Stijn), en of we ook een afbeeldingensitemap willen. Pas bouwen na de eerste pagina's.

Open punten: budget bevestigen, categorie-indeling commissie controleren bij bol, bol API-voorwaarden art. 3.7.

## Dashboard (`dashboard/`)

Stijn volgt de site in een privé Claude-artifact (https://claude.ai/artifact/HiNxFXeweJkgq8GdYN2qpE), alleen om te kijken. Vijf schermen: Overzicht, Keywords en clusters, Kalender, Prestaties (na livegang) en Gezondheid. De repo blijft de bron.

- Het artifact bestaat uit twee bestanden: `index.html` (de pagina, gewone HTML zonder build) en `data.json` (een momentopname).
- Live: bij het openen leest de pagina de repo via de GitHub-koppeling van de kijker in claude.ai (artifact-capability `mcp`, connector `github`, tools `get_file_contents`, `list_pull_requests` en `list_issues`): `data/*.json`, `app/data/navigation.ts`, alle Markdown in `content/` en de open issues en PR's. De eerste keer vraagt claude.ai om toestemming. Een schedule is daarvoor niet nodig.
- Vangnet: lukt live geheel of voor een deel niet, dan komt dat deel uit `data.json`. De regel bovenaan de pagina zegt wat live is, wat uit de momentopname komt en waarom. `node dashboard/build-data.mjs [map]` maakt die momentopname uit dezelfde bestanden (open issues en PR's via `gh api`). Het script verzamelt alleen; alle verwerking zit in `index.html`, zodat live en momentopname gelijk rekenen.
- Status van een pagina: die uit `data/pages.json`, tenzij de repo verder is (issue met planner-marker, open PR met `Closes #issue`, artikel in `content/` zonder `example`). Verschillen staan op het scherm Gezondheid.
- Bijwerken: een wijziging aan `index.html` gaat eerst via een PR en daarna naar het artifact, samen met een nieuwe `data.json`. Gebruikt de pagina een andere tool of koppeling, pas dan eerst de declaratie van het artifact aan (`declare_capabilities`).
- De kalender toont een voorgestelde dag; `planning.json` legt alleen de week vast.

---
name: affiliate-content-rules
description: Harde regels voor elk muntthee.nl-artikel (eerlijkheid, gezondheid, affiliate, claims, stijl, frontmatter). Lees dit eerst bij het schrijven of controleren van content.
---

# Regels voor elk artikel

Deze regels gelden voor alle paginatypen. De opbouw per type staat in `article-best-x`, `article-comparison`, `article-buyers-guide` en `article-explainer`. De regels zijn zo geschreven dat de checker ze kan toetsen.

## 1. De lezer eerst

- Het antwoord staat bovenaan. Affiliate-links komen daarna.
- Schrijf Nederlands, "je" en "jij", rustig en concreet, als een kennis die zich verdiept heeft. Geen uitroeptekens, geen superlatieven zonder onderbouwing ("de allerbeste").
- Elke pagina heeft een **eigen bijdrage** (frontmatter `ownContribution`): iets wat de huidige zoekresultaten niet hebben. Bijvoorbeeld een eigen vergelijkingstabel met criteria, een berekening, een keuzehulp, een invalshoek die concurrenten missen. Geen eigen bijdrage, geen PR. Kijk naar de huidige top van de zoekresultaten voordat je de invalshoek kiest, en benoem die invalshoek zichtbaar in de tekst.
- Geen opvulling. De woordaantallen per type zijn een richtlijn, geen doel.

## 2. Eerlijk over onderzoek

We proeven en testen niet zelf (nog niet). We schrijven "op basis van onderzoek": productspecificaties, bol-productdata en ervaringen van kopers.

Verboden, ook zonder aanhalingstekens, ook in titels en alt-teksten:

- "getest", "wij testten", "in onze test", "uitgebreid getest", "geproefd", "ik proefde", "wij proefden", "in de praktijk gebleken", "ervaring uit eigen gebruik";
- verzonnen auteurs, bio's, anekdotes, aankopen, klantcitaten of aantallen ("duizenden tevreden klanten");
- "review" als label voor iets wat niet echt een beoordeling op basis van eigen onderzoek is. Gebruik "vergeleken" of "onderzocht".

Toegestaan: "Op basis van specificaties en kopers-ervaringen", "we vergeleken", "volgens de fabrikant", "kopers noemen vaak". Is een product echt getest, dan staat dat in het issue en de PR, met foto's of metingen als bewijs. Alleen dan mag het woord "getest".

Elk artikel met producten bevat het blok `::how-we-assess` (kop "Zo beoordelen we", daarin "Wat we bekeken" en "Wat we niet deden"). De vaste tekst komt uit het component; schrijf hem niet zelf. De inhoud van het blok is optioneel en bevat alleen de criteria voor deze categorie:

  ```md
  ::how-we-assess
  Voor theepotten letten we op inhoud, materiaal en de zeef.
  ::
  ```

## 3. Gezondheid

Thee raakt aan gezondheid, en dat is een gevoelig onderwerp (YMYL). Er gelden EU-regels voor gezondheidsclaims, ook op blogs, en met productkaarten leggen wij zelf het verband tussen product en claim.

- Een artikel raakt aan gezondheid zodra er iets staat over een effect op lichaam of klachten. Zet dan `health: true` en vul `sources` met titel, url en controledatum.
- **Zonder bronlink geen gezondheidsstelling.** Bronnen: Voedingscentrum, EFSA, NVWA, Europees claimsregister, RIVM, peer-reviewed onderzoek. Niet: andere affiliate-blogs, webshops, fabrikantpagina's.
- Verboden: "helpt tegen", "helpt bij" [klacht of aandoening], "geneest", "voorkomt", "verlicht", "bestrijdt", "ontgift", "detox", "versterkt je weerstand", "afvallen/vermageren", "kalmerend", "ontstekingsremmend".
- Verboden zonder toegestane claim: "gezond", "gezonder", "supergezond", "natuurlijk geneesmiddel".
- Gebruik terughoudende bewoordingen met bron: "Er is beperkt onderzoek naar het effect van pepermunt op [onderwerp] ([bron])", "Traditioneel wordt munt gebruikt na de maaltijd; wetenschappelijk bewijs hiervoor is beperkt ([bron])".
- Veiligheidsinformatie (zwangerschap, borstvoeding, medicijngebruik, kinderen, maximale hoeveelheid) komt **alleen uit een bron**, nooit uit het taalmodel. Staat er geen bron, laat de bewering dan weg.
- Nooit een gezondheidsclaim in een titel, een meta-description, op een productkaart of in de labels van een kaart.
- Elk gezondheidsstuk eindigt met `::health-note` (kop "Over gezondheid", bron en controledatum, vaste disclaimer). De disclaimer komt uit het component: "Dit is geen medisch advies. Heb je klachten, gebruik je medicijnen of ben je zwanger? Overleg met je huisarts of apotheker." Syntax; de inhoud is wat bekend is, in neutrale woorden en met een bron:

  ```md
  ::health-note{source="Voedingscentrum" url="https://…" checked-at="2026-12-17"}
  Er is beperkt onderzoek naar het effect van pepermunt op [onderwerp].
  ::
  ```
- Twijfel je of iets een gezondheidsclaim is? Laat het weg of markeer het in de PR voor Stijn.

## 4. Affiliate en producten

- Elke pagina met links naar bol.com begint, boven de eerste affiliate-link, met `::affiliate-notice` (vaste tekst uit het component, zonder inhoud):

  ```md
  ::affiliate-notice
  ::
  ```
- Elke affiliate-link heeft `rel="sponsored nofollow"`. De componenten zorgen hiervoor; schrijf geen kale bol-links in de tekst.
- Producten gaan met een productkaart: `::bol-card` met de EAN. Een product zonder geldige EAN (13 cijfers met kloppend controlegetal) krijgt geen kaart; het component toont een ongeldige EAN ook niet en meldt dat in de build. Verse munt, zelfgemaakte recepten en andere zaken zonder EAN beschrijf je in tekst, zonder kaart en zonder link.
- Productkaart (`::bol-card`, gebouwd in `layers/affiliate/app/components/content/BolCard.vue`). De tekst direct onder de regel is de uitleg van één zin, `#pros` en `#cons` zijn optioneel. Zonder `rank` (koopgids, vergelijking) toont de kaart alleen het label:

  ```md
  ::bol-card{ean="[13 cijfers]" rank="1" label="Beste algemeen"}
  Eén zin uitleg voor wie dit past.

  #pros
  - maximaal drie punten uit specificaties of kopers-ervaringen
  #cons
  - maximaal drie punten, ook uit specificaties of kopers-ervaringen
  ::
  ```

  Rang en label zijn onze keuze (kort, geen werkwoord: "Beste budget"). Naam, foto, specificaties, prijs en voorraad komen uit de bol-data; zolang die koppeling er niet is, toont de kaart placeholders in blokhaken. De prijs en voorraad zijn een momentopname per build: de kaart zet er de datum bij en de knop heet "Actuele prijs bij bol". Staat er een gezondheidsclaim op de kaart, dan is de PR fout.
- Placeholders in de tekst schrijf je met backslashes: `\[prijs\]`, `\[Merk\]`. Zonder backslash leest MDC de blokhaken als syntax en verdwijnen ze. In attributen en frontmatter hoeft dat niet.
- **Geen verzonnen feiten.** Prijs, voorraad, afmetingen, inhoud, materiaal en merknamen komen uit de productdata van bol. Ontbreekt iets, schrijf dan "de fabrikant geeft hier geen cijfer voor" of een placeholder in blokhaken: `[prijs]`, `[Merk]`, `[datum]`. Verzin nooit een getal om een sectie vollediger te laten lijken.
- Prijzen in lopende tekst en tabellen alleen uit bol-data en altijd met datum ("per [datum]"). De prijs op de kaart is een momentopname; de knop leidt naar de actuele prijs.
- Gebruik geen bol-reviewteksten of -foto's anders dan via de kaart. Wek nooit de indruk dat de site van bol is.
- Een product dat uitverkocht blijkt: kaart laten staan, voorraad tonen, en in de PR markeren voor controle.

## 4a. Interne links

Interne links helpen de lezer verder en laten zien hoe de pagina's samenhangen. Ze zijn net zo belangrijk als de tekst zelf.

- **Uitgaand**: elk artikel linkt in de lopende tekst naar minstens twee bestaande pagina's, waarvan minstens één in hetzelfde cluster (`cluster` in de frontmatter, `data/clusters.json`).
  - Een spoke linkt altijd naar de pijler van zijn cluster, als die bestaat.
  - Een uitlegartikel linkt naar de koopgids of beste lijst in zijn cluster, als die bestaat (`::related-link` of een zin in de tekst).
  - Een pijler, koopgids of beste lijst linkt naar de bestaande spokes waar de lezer na het lezen iets aan heeft.
- **Inkomend**: elk artikel krijgt een link uit minstens één ander artikel, niet alleen uit het menu of de rubriekpagina. Is het het eerste artikel van zijn cluster, dan geldt dit zodra er een tweede is.
- **Terugkoppelen**: een nieuwe pagina krijgt in dezelfde PR een link vanuit bestaande artikelen (zie `content-writer`). Zo hoeft niemand later te onthouden dat er nog links ontbreken.
- Link alleen naar pagina's die bestaan. Een pagina die nog niet bestaat, laat je weg; die link komt via het terugkoppelen of de wekelijkse controle van de beheerder.
- Ankertekst: beschrijvend en natuurlijk in de zin, zoals "welke munt je kunt kiezen" of "onze koopgids voor theeglazen". Varieer, nooit "klik hier" en niet steeds letterlijk het zoekwoord. Hooguit één link per artikel naar dezelfde pagina, plus eventueel één `::related-link`.
- Interne links eindigen op een slash en hebben geen domeinnaam: `/muntthee/soorten-munt/`.
- Externe links (bronnen) krijgen vanzelf `rel="nofollow noopener"`; daar hoef je niets voor te doen. Bronnen noem je eerlijk, maar ze krijgen geen linkwaarde.

## 4b. Tips en waarschuwingen

Voor een korte tip of waarschuwing in de tekst: `::callout{type="tip"}` of `::callout{type="let-op"}` (optioneel `title="…"`), met gewone Markdown erin. Spaarzaam: hooguit een of twee per artikel. Gezondheidsinformatie hoort nooit in een callout maar in `::health-note`; een koopadvies ook niet.

## 4c. Blokken voor de opbouw

De artikelpagina zelf is voor alle typen gelijk (kop, inhoudsopgave uit de h2's, tekst). Wat per type anders oogt, schrijf je met deze blokken:

- `::short-answer` het korte antwoord in een groen vlak; `{size="lg"}` voor "het antwoord in twee zinnen", `{columns}` voor twee opties naast elkaar (begin elke alinea met een vetgedrukte kop).
- `::key-points` om een genummerde lijst: per punt een vetgedrukte kop en op de volgende regel de uitleg (koopgids: "wat je moet weten in 5 punten").
- `::steps` om de h3's van een stappenplan: de nummers komen vanzelf.
- `::chip-list` om een korte opsomming (bijvoorbeeld "wat heb je nodig").
- `::related-link{to="/pad/" title="…" label="Koopgids"}` voor één opvallende interne link.
- `::option-cards` met `:::option-card{title="Kies A als je…"}` voor "voor wie past wat".

Tabellen zijn gewone Markdown-tabellen: de eerste kolom wordt de rijkop, en op mobiel stapelt de tabel als kaartjes per rij.

## 5. Claims

Een bewering mag alleen als ze in de productdata staat, algemene vakkennis is die niemand betwist, of een bron heeft.

- Bron of herformuleren: exclusiviteit ("de enige", "een van de weinige"), getallen en percentages ("tot 3x zuiniger"), superlatieven ("beste van de markt") en prestatiecijfers.
- Maak elke positieve of vergelijkende bewering concreet: getal, materiaal of een specifieke situatie. Fout: "biedt een goede balans". Goed: "borosilicaatglas, 350 ml, tegen hete thee tot kokend water" (als dat in de productdata staat).
- Eigen oordeel mag, mits herkenbaar als oordeel en met reden.

## 6. Stijl

Schrijf als een ervaren redacteur, niet als een assistent.

- Geen em-dashes of en-dashes. Gebruik komma's, punten of een nieuwe zin.
- Geen opvulzinnen: "In deze uitgebreide gids", "Het is belangrijk om te onthouden", "Laten we eens kijken naar", "Kortom", "Ongeacht je keuze", "Daarnaast is het vermeldenswaardig".
- Geen meta-eerlijkheid: "Eerlijk gezegd", "Het eerlijke antwoord is", "De keerzijde is eerlijk", "Om transparant te zijn". Schrijf de zwakte direct.
- Geen brugzin technisch-naar-praktisch: "Dat klinkt technisch, maar in de praktijk". Geef het detail direct in zijn praktische betekenis.
- Geen zakelijk of academisch jargon ("gevalideerde technologie", "geoptimaliseerd voor", "evidence-based aanpak"). Schrijf zoals een medewerker van een goede theewinkel een klant adviseert.
- Geen opening als "Op zoek naar..." of "Wil je weten...". Begin met het antwoord of een concrete situatie.
- Gebruik het juiste lidwoord bij productcategorieën ("de muntthee", "het theeglas").
- Varieer zinslengte en alinealengte. Geen herhaling van dezelfde zinsstructuur per product.
- Koppen: beschrijvend en zonder clickbait. Interne links hebben beschrijvende ankertekst, nooit "klik hier".

## 7. Veelgestelde vragen

Elk artikel eindigt met een FAQ van 4 tot 6 vragen (korter bij `explainer`: 3 tot 5).

- Elke vraag heeft een antwoord van **maximaal 40 woorden dat op zichzelf leesbaar is**, gevolgd door 1 tot 2 zinnen uitleg.
- Neem minstens twee vragen over uit "Mensen vragen ook" uit de zoekresultaten (staat in het issue).
- Herhaal geen onderwerp dat al in een kop van het artikel zit. De FAQ is voor randgevallen: onderhoud, combinaties, alternatieven, bewaren.
- Botsen die twee regels (een vraag uit "Mensen vragen ook" overlapt met een kop), dan wint "Mensen vragen ook": houd de vraag, antwoord in maximaal 40 woorden en verwijs naar het stuk waar het uitgebreid staat. Dat is geen fout voor de redacteur.

## 8. Frontmatter

Het schema staat in `layers/affiliate/content-schema.ts` en wordt bij de build afgedwongen. Sleutels in het Engels, waarden in het Nederlands.

```yaml
---
title: Beste theeglazen voor muntthee
description: Welk glas kies je voor muntthee? We vergeleken ... (maximaal 155 tekens, geen gezondheidsclaim)
type: best-of            # best-of | comparison | buyers-guide | explainer
intent: commercial       # informational | commercial | transactional | navigational (uit de SERP, niet geraden)
primaryKeyword: beste theeglazen
cluster: accessoires-glazen
category: /accessoires/theeglazen/   # rubriek of onderwerp uit het menu; nodig voor artikelen in beste/ en vergelijk/
featured: false          # true = uitgelicht in het megamenu en op de homepage (hooguit één artikel)
publishedAt: '2026-12-17'
updatedAt: '2026-12-17'
ownContribution: Eigen vergelijkingstabel met inhoud, materiaal en hittebestendigheid per glas.
products:
  - ean: '8712345678901'
    label: Beste algemeen
health: false
sources: []
---
```

Waar het bestand komt: `content/<map>/<slug>.md`. Slug in het Nederlands, kleine letters, koppeltekens, zonder jaartal. Mappen: `muntthee/` (kern: uitleg, recepten, koopgidsen over thee zelf), `accessoires/` (potten, glazen, planten), `beste/` (best-of), `vergelijk/` (vergelijkingen).

## 9. Checklist voor de checker

Vaste controles (gates), vóór de inhoudelijke beoordeling:

1. Frontmatter volledig en geldig; `type` komt overeen met de map en de opbouw.
2. Elke `ean` heeft 13 cijfers met kloppend controlegetal, komt voor in de tekst als kaart, en omgekeerd.
3. Geen verboden zinnen uit paragraaf 2, 3 en 6.
4. `health: true` ⇒ minstens één bron met url en controledatum, en `::health-note` aanwezig. Een gezondheidsstelling zonder bron ⇒ blokkeren.
5. `::affiliate-notice` boven de eerste kaart; `::how-we-assess` aanwezig bij productartikelen.
6. Alle links werken. Interne links volgen paragraaf 4a: minstens twee uitgaande (waarvan een in het cluster, naar de pijler als die bestaat), minstens één inkomende uit een ander artikel zodra er een ander artikel in het cluster bestaat, en de terugkoppeling is gedaan. Wijzigt de PR andere artikelen, dan alleen door links toe te voegen.
7. Geen prijs in de tekst zonder datum; geen placeholder in blokhaken die nog open staat, behalve `[prijs]`, `[Merk]` en `[datum]` die het component invult.

Inhoudelijke beoordeling (rubric), elk punt met ja, nee of twijfel en een korte reden:

1. Beantwoordt het begin van de pagina de vraag achter het zoekwoord, bij de intentie in de frontmatter?
2. Is de eigen bijdrage echt, zichtbaar in de tekst en niet te vinden in de huidige top van de zoekresultaten?
3. Staat elke bewering in de productdata of bronnen, en is er niets verzonnen?
4. Heeft elk product een eigen reden en is duidelijk voor wie het níet past?
5. Is de toon rustig en concreet, zonder AI-patronen uit paragraaf 6?
6. Zou een lezer zonder affiliate-links nog steeds iets aan deze pagina hebben?

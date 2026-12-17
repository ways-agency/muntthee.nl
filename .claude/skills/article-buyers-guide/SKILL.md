---
name: article-buyers-guide
description: Template voor een koopgids (type buyers-guide): helpt kiezen met criteria en 2 tot 4 voorbeeldproducten, in content/muntthee/ of content/accessoires/. Lees eerst affiliate-content-rules.
---

# Koopgids (`type: buyers-guide`)

Uitleg die een lezer helpt een goede aankoop te doen, bijvoorbeeld "waar let je op bij een theepot" of "welke muntthee past bij jou". De lezer wil de criteria begrijpen, niet meteen een lijstje. Badge: **Koopgids**. Bestand: `content/accessoires/<slug>.md` voor potten, glazen en planten, `content/muntthee/<slug>.md` voor de thee zelf.

Lees eerst `affiliate-content-rules`. Wat daar staat, geldt hier ook.

## Invoer (uit het issue)

- `primaryKeyword`, intentie en samenvatting van de huidige top-10.
- Optioneel 2 tot 4 voorbeeldproducten met EAN en bol-data. Zonder producten mag de koopgids zonder kaarten.
- Voorgestelde eigen invalshoek; "Mensen vragen ook".

## Kernprincipe

De koopgids is het fundament onder de `best-of` pagina's in hetzelfde cluster: hier staat waarom de criteria ertoe doen, daar staan de keuzes. Verwijs naar elkaar. Producten zijn voorbeelden bij een criterium, geen verkooplijst.

## Opbouw

Richtlijn 1000 tot 1500 woorden bij een smal onderwerp, 1500 tot 2200 bij een breed onderwerp. Nooit opvullen.

1. **H1** met het zoekwoord.
2. **Wat je moet weten in 5 punten** (50 tot 100 woorden, direct onder de H1): de kern van de keuze in vijf korte punten. Dit is de samenvatting die je citeert.
3. `::affiliate-notice` (alleen als de pagina kaarten of links naar bol bevat).
4. **Welke soorten bestaan er** (H2): types en wat ze onderscheidt, met een concreet element per type.
5. **Waar let je op** (H2): 5 tot 6 criteria als H3, elk 80 tot 150 woorden, met uitleg waarom het ertoe doet en een concreet element (getal, materiaal of situatie). Dit blok is de eigen bijdrage; kies de criteria zorgvuldig en leg uit wat je weglaat.
6. **Voor welk type lezer past wat** (H2): koppel soorten aan situaties, met voorbeeldproducten (`::bol-card`, 2 tot 4 stuks).
7. `::how-we-assess` als er producten staan.
8. **Veelgemaakte fouten bij de keuze** (H2): 3 tot 5 fouten met een concrete reden en het alternatief.
9. **Budget** (H2, optioneel): wat je voor welk bedrag mag verwachten. Alleen met prijzen uit bol-data en datum, anders als prijsklasse met uitleg hoe je die klasse bepaalde.
10. **Gezondheid** alleen als het onderwerp erom vraagt (`::health-note`).
11. **Veelgestelde vragen**: 4 tot 6, over randgevallen die de criteria niet dekken.

Blokken (zie `affiliate-content-rules` 4c): `::key-points` voor de vijf punten bovenaan, `::callout{type="tip" title="Check voor je koopt"}` voor een korte checklist. Voorbeeld: `content/muntthee/muntthee-kopen.md`.

## Eigen bijdrage, voorbeelden

- Een checklist of keuzehulp die de top-10 niet heeft.
- Criteria die concurrenten weglaten, met uitleg.
- Een tabel die soorten koppelt aan situaties.

## Checklist voor de schrijver

- [ ] `type: buyers-guide`, `products` (mag leeg) gelijk aan de kaarten.
- [ ] Vijf punten bovenaan komen terug in de criteria.
- [ ] Elk criterium heeft een concreet element.
- [ ] Interne links naar de `best-of` en eventueel `comparison` pagina's in hetzelfde cluster, met beschrijvende ankertekst.
- [ ] Alle gates en de rubric uit `affiliate-content-rules` doorlopen.

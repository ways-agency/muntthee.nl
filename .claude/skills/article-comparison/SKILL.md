---
name: article-comparison
description: Template voor een vergelijking X versus Y (type comparison): 2 tot 3 producten of opties naast elkaar, in content/vergelijk/. Lees eerst affiliate-content-rules.
---

# Vergelijking (`type: comparison`)

Twee of drie opties naast elkaar, bijvoorbeeld "glazen theepot of keramische theepot" of "verse munt of muntthee uit zakjes". Helpt een lezer die al twijfelt tussen specifieke opties. Badge: **Vergelijking**. Bestand: `content/vergelijk/<slug>.md`.

Lees eerst `affiliate-content-rules`. Wat daar staat, geldt hier ook.

## Invoer (uit het issue)

- `primaryKeyword` (meestal "X vs Y" of "X of Y"), intentie en samenvatting van de huidige top-10.
- De opties. Voor productvergelijkingen: 2 of 3 producten met EAN en bol-data. Voor vergelijkingen tussen soorten (verse munt versus zakjes) zijn er producten per optie; zonder EAN geen kaart.
- Voorgestelde eigen invalshoek.

## Kernprincipe

De lezer wil een keuze kunnen maken. Vergelijk op een paar criteria die er echt toe doen, geef per criterium een duidelijke winnaar of "gelijk", en eindig met wie waarvoor het beste kiest. Een vergelijking zonder conclusie is geen vergelijking.

## Opbouw

Richtlijn 1200 tot 2500 woorden. Nooit opvullen.

1. **H1** met beide opties in de titel.
2. **Korte conclusie (50 tot 70 woorden)** direct onder de H1: wat kies je in welke situatie. Noem beide opties.
3. `::affiliate-notice`
4. **Het verschil in één oogopslag** (H2): tabel met de verschillen op de criteria die we gebruiken. Per cel een waarde uit de productdata of "de fabrikant geeft hier geen cijfer voor".
5. `::bol-card` voor elke optie.
6. `::how-we-assess`: welke criteria we kozen en waarom, en welke bronnen we gebruikten.
7. **Vergelijking op [criterium]** (H2), 3 keer. Per criterium 150 tot 250 woorden, een duidelijke uitkomst ("A wint, B is voldoende voor...") en een concreet element.
8. **Voor wie past wat** (H2): per optie voor welke lezer ze past, en voor wie niet.
9. **Gebreken maar geen dealbreakers** (H2): per optie de zwakke punten die je kunt accepteren, met reden.
10. **Ons eindoordeel** (H2): per situatie een keuze, kort. Herhaal de kaarten alleen als dat de lezer helpt.
11. **Gezondheid** alleen als het onderwerp erom vraagt (`::health-note`).
12. **Veelgestelde vragen**: 4 tot 6.

Blokken (zie `affiliate-content-rules` 4c): `::short-answer{columns}` voor de korte conclusie per optie, een gewone tabel voor de verschillen, `::option-cards` voor "voor wie past wat". Zet `category` op de rubriek of het onderwerp. Voorbeeld: `content/vergelijk/losse-munt-of-builtjes.md`.

## Eigen bijdrage, voorbeelden

- Een keuzehulp in vragen ("Drink je vooral onderweg? Kies B").
- Een criterium dat de top-10 niet gebruikt.
- Een berekening uit bol-data met datum.

## Checklist voor de schrijver

- [ ] `type: comparison`, `products` gelijk aan de kaarten (2 of 3).
- [ ] Elk criterium heeft een uitkomst; de conclusie bovenaan komt overeen met het eindoordeel.
- [ ] Geen "winnaar" op een criterium zonder concreet element uit de data.
- [ ] Beide opties krijgen eerlijk hun zwakke punten.
- [ ] Interne link naar de bijbehorende `best-of` of koopgids, met beschrijvende ankertekst.
- [ ] Alle gates en de rubric uit `affiliate-content-rules` doorlopen.

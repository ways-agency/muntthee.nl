---
name: article-best-x
description: Template voor een beste-X artikel (type best-of): gecureerde lijst met 3 tot 7 producten, per use-case, in content/beste/. Lees eerst affiliate-content-rules.
---

# Beste-X (`type: best-of`)

Gecureerde lijst met de beste producten in een categorie, bijvoorbeeld "beste theeglazen voor muntthee". Rankt op commercial-investigation zoekopdrachten. Badge: **Beste lijst**. Bestand: `content/beste/<slug>.md`.

Lees eerst `affiliate-content-rules`. Wat daar staat, geldt hier ook en wordt hier niet herhaald.

## Invoer (uit het issue van de planner)

- `primaryKeyword`, intentie (uit de SERP) en een samenvatting van de huidige top-10: welk paginatype staat er, waar overlappen ze, wat missen ze.
- 3 tot 8 kandidaat-producten met EAN en bol-data.
- "Mensen vragen ook" en gerelateerde zoekopdrachten.
- Cluster en pagina's om naar te linken.
- Een voorgestelde eigen invalshoek. Ontbreekt de SERP-samenvatting, stop dan en vraag erom in het issue: geen artikel op een blinde invalshoek.

## Kernprincipe

Segmenteer op **use-case**, niet op een nummering. Geen "nummer 1 tot 7" op alleen prijs of populariteit. Elke keuze heeft een rol en een reden voor wie die past: "Beste algemeen", "Beste budget", "Beste voor onderweg". Twee keuzes met dezelfde reden: schrap er één.

## Aantal producten

Hang af van de breedte van het zoekwoord (aantal bepalende woorden naast de categorie):

- Breed ("beste theeglazen"): 5 tot 7.
- Middel ("beste dubbelwandige theeglazen"): 4 tot 5.
- Smal ("beste theeglas voor verse munt onder 15 euro"): 3 tot 4.

Minimaal 3, maximaal 7. Ontdubbel op merk en modellijn: varianten die alleen in kleur of maat verschillen zijn één keuze. Noem weggelaten varianten kort in "Producten die we lieten liggen" of laat ze weg.

## Opbouw

Richtlijn 1200 tot 1800 woorden bij een smal zoekwoord, 1800 tot 2500 bij een middel, 2500 tot 3500 bij een breed zoekwoord. Nooit opvullen.

1. **H1** met het zoekwoord in de eerste helft. Patroon niet letterlijk kopiëren van de top-10. Geen jaartal tenzij het zoekwoord er een heeft.
2. **Inleiding / korte antwoord (50 tot 70 woorden)**, direct onder de H1, zonder inleidende zin. Bevat het zoekwoord in de eerste of tweede zin en noemt minstens drie keuzes met rol en productnaam, elk in maximaal 12 woorden. Geen vraagzin als opening.
3. `::affiliate-notice`
4. **Het korte antwoord** (H2): tabel met alle keuzes: productnaam (alleen merk en model), beste voor, de belangrijkste specificaties van deze categorie, prijs per [datum] uit bol-data. De kolommen kies je per categorie; ze zijn je eigen bijdrage.
5. `::how-we-assess` ("Zo beoordelen we"): bronnen en criteria voor déze categorie, en een zin over de segmentatie op use-case. De vaste tekst komt uit het component en zegt eerlijk dat we niet zelf proeven, zonder dat als excuus te brengen. De criteria voor deze categorie staan als gewone tekst binnen het blok.
6. **Per keuze een H2** met rol en productnaam ("Beste budget: [Productnaam]"), de `::bol-card`, en daaronder 2 alinea's van 3 tot 5 zinnen (ongeveer 120 tot 180 woorden): waarom deze keuze, met concrete elementen uit de productdata; voor wie het níet past (minstens twee redenen); sterke en zwakke punten. De eerste keuze mag breder (ongeveer 40 procent van de productsecties) met minstens drie concrete bewijspunten uit de specificaties of uit patronen in kopers-ervaringen.
7. **Producten die we lieten liggen** (H2, optioneel): populaire producten die afvielen, met één reden per product.
8. **Waar let je op** (H2): 5 tot 6 criteria met een H3 per criterium, elk 80 tot 120 woorden, met een concreet element per criterium.
9. **Gezondheid** (alleen als het onderwerp erom vraagt, zie rules): `::health-note`.
10. **Veelgestelde vragen** (H2): 4 tot 6, volgens de FAQ-regels.

Blokken (zie `affiliate-content-rules` 4c): het korte antwoord is een gewone tabel; links in de tabel naar de H2 van elke keuze. Zet `category` op de rubriek of het onderwerp waar de lijst bij hoort. Voorbeeld: `content/beste/beste-muntthee.md`.

## Eigen bijdrage, voorbeelden

- Vergelijkingstabel met criteria die de top-10 niet gebruikt (bijvoorbeeld inhoud in ml en hittebestendigheid naast elkaar).
- Een segmentatie die de top-10 niet heeft (verse munt versus zakjes, per gebruik, per budget).
- Een berekening uit bol-data met datum (bijvoorbeeld prijs per 25 theezakjes of per 100 gram), alleen als de data er echt is.

## Checklist voor de schrijver

- [ ] Frontmatter volgens het schema, `type: best-of`, `ownContribution` ingevuld, `products` gelijk aan de kaarten.
- [ ] Rollen per keuze uniek; geen nummering als structuur.
- [ ] Elke keuze minstens twee `niet geschikt voor`-redenen.
- [ ] Tabel heeft in elke cel een waarde of "de fabrikant geeft hier geen cijfer voor". Nooit "zie productpagina".
- [ ] Eigen invalshoek komt zichtbaar voor in de inleiding of een eigen H2.
- [ ] Het zoekwoord komt minstens twee keer voor (H1 en inleiding tellen mee), niet geforceerd.
- [ ] Minstens één interne link naar een pagina in hetzelfde cluster, met beschrijvende ankertekst.
- [ ] Alle gates en de rubric uit `affiliate-content-rules` doorlopen.

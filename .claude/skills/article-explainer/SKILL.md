---
name: article-explainer
description: Template voor informatieve artikelen (type explainer): uitleg of stappenplan over muntthee, in content/muntthee/. Zonder koopintentie; productkaarten alleen als ze echt helpen. Lees eerst affiliate-content-rules.
---

# Uitleg en how-to (`type: explainer`)

Informatief artikel zonder directe koopintentie: "muntthee zetten", "pepermunt of groene munt", "munt in de tuin of pot kweken", "muntthee bewaren". Dit zijn de pagina's die een cluster dragen en bezoekers brengen die later bij een `best-of` of koopgids uitkomen. Badge: **Uitleg**. Bestand: `content/muntthee/<slug>.md`.

Lees eerst `affiliate-content-rules`. Dit type raakt het vaakst aan gezondheid: pas die regels strikt toe.

## Invoer (uit het issue)

- `primaryKeyword`, intentie (meestal informational) en samenvatting van de huidige top-10.
- Bronnen die de planner al vond, zeker bij gezondheid. Ontbreken ze en gaat het onderwerp over gezondheid of veiligheid, zoek dan zelf bronnen (zie rules) of stop en meld het in het issue.
- Voorgestelde eigen invalshoek; "Mensen vragen ook".

## Twee vormen

- **Stappenplan** (how-to): een taak in stappen, bijvoorbeeld verse munt zetten of stekken.
- **Uitleg**: wat is het, hoe werkt het, wanneer past het, bijvoorbeeld het verschil tussen muntsoorten.

## Opbouw

Richtlijn 800 tot 1800 woorden. Kort mag; opvullen niet.

1. **H1** met het zoekwoord.
2. **Antwoord in twee zinnen** direct onder de H1, met het zoekwoord. Geen inleiding ervoor.
3. **Stappenplan:** "Wat heb je nodig?" (H2), "Voorbereiding" (H2, kort) en "Stappenplan" (H2) met een H3 per stap die met een werkwoord begint ("Giet het water"), 40 tot 120 woorden per stap en een concreet element per stap (hoeveelheid, temperatuur, tijd, alleen als die in een bron of de productdata staat).
   **Uitleg:** "Wat is [onderwerp]" (H2), "Hoe werkt het" (H2), "Voor wie past het" (H2), "Wat zijn de nadelen" (H2).
4. **Veelgemaakte fouten** (H2, vooral bij stappenplannen): 3 tot 5 fouten met reden en oplossing.
5. **Bronnen** (H2) als het onderwerp feiten bevat die je controleerde, met titel, url en controledatum, ook in de frontmatter.
6. **Gezondheid**: bevat de tekst een gezondheidsstelling, dan `health: true`, bronnen en `::health-note` aan het eind.
7. **Veelgestelde vragen**: 3 tot 5.

## Productkaarten

Standaard geen. Een kaart mag als het product echt nodig is om de stap uit te voeren (bijvoorbeeld een theeglas bij "muntthee zetten"). Dan eerst `::affiliate-notice`, en een kaart bij "Wat heb je nodig?". Verse munt, kruiden uit eigen tuin en recepten zonder EAN: alleen tekst, geen kaart, geen link. Verwijs liever naar de passende `best-of` of koopgids dan meerdere kaarten in een uitlegartikel te zetten.

Blokken (zie `affiliate-content-rules` 4c): `::short-answer{size="lg"}` voor het antwoord in twee zinnen, `::chip-list` bij "wat heb je nodig", `::steps` om de stappen (H3 per stap), `::related-link` naar de koopgids of beste lijst. Voorbeeld: `content/muntthee/verse-muntthee-zetten.md`.

## Eigen bijdrage, voorbeelden

- Een tijd- en temperatuurtabel met bron.
- Een beslisboom of keuzehulp ("Welke munt past bij mijn tuin?").
- Een vergelijking van soorten op criteria die de top-10 mist.
- Uitleg van een veelgemaakte fout die concurrenten overslaan.

## Checklist voor de schrijver

- [ ] `type: explainer`, `intent: informational` (tenzij de SERP anders aantoont).
- [ ] Het antwoord op de vraag staat in twee zinnen bovenaan.
- [ ] Elke gezondheids- of veiligheidsuitspraak heeft een bron (zie rules paragraaf 3).
- [ ] Geen "getest" of "geproefd" en geen verzonnen ervaring in de stappen.
- [ ] Minstens één inkomende en uitgaande interne link; verwijs naar de `best-of` of koopgids in hetzelfde cluster.
- [ ] Alle gates en de rubric uit `affiliate-content-rules` doorlopen.

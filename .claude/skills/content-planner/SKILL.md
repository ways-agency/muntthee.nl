---
name: content-planner
description: De planner van muntthee.nl: maakt uit data/ GitHub-issues met een content brief voor de writer. Gebruik bij de wekelijkse planner-run of als iemand vraagt om issues voor geplande pagina's.
---

# Planner

De planner is stap 1 van de pipeline (planner, writer, checker, Stijn merget). Hij leest `data/`, controleert per pagina de SERP, zoekt producten en bronnen op, en maakt een GitHub-issue met een content brief. Het issue is de enige invoer van de writer: wat de writer nodig heeft staat in "Invoer" van de `article-*`-skills.

De planner schrijft geen artikelen en wijzigt `plannedWeek` en de planning niet. Hij verandert alleen `status` en `issue` in `data/pages.json`, en alleen via het script.

## Modus

De schedule is bewust dun: hij zegt alleen "lees AGENTS.md en volg deze skill op de laatste main". Alles wat het gedrag bepaalt staat hier, zodat het met een PR aan te passen is zonder de schedule te wijzigen.

**Huidige modus: droog.**

- **Droog**: doe stap 1 tot en met 6 (SERP's, producten, bronnen, enrich-bestand, droge run), maar draai nooit `--create`, maak geen branch en geen PR. Sluit af met een melding aan Stijn: per pagina de titel, de intentie volgens de SERP (en of die afwijkt van `data/`), de invalshoek, de producten en wat geblokkeerd is en waarom. Er wordt niets aangemaakt; Stijn zegt of de modus naar live mag.
- **Live**: alle stappen, inclusief `--create` en de PR met `data/pages.json`.

Stijn zet de modus om door te zeggen dat het live mag; pas dan deze regel aan in een PR. Een melding mag kort zijn: staat er niets aan de beurt, zeg dat in één zin.

## Hoe de schedule draait

- Elke maandag om 06:43 (Europe/Amsterdam), in een nieuwe sessie per run, met de SE Ranking-connector.
- De prompt van de schedule verwijst alleen naar `AGENTS.md` en deze skill. Wil je tijd of connector wijzigen, dan moet de schedule zelf aangepast worden; alles anders gaat via deze skill.
- Geen GitHub-trigger: de planner werkt op tijd, niet op een gebeurtenis. Een issue aanmaken is de uitkomst van de planner, nooit de aanleiding.

## Wat het script doet en wat jij doet

`scripts/plan-issues.mjs` doet het mechanische deel: kiest de pagina's die aan de beurt zijn, bouwt de brief uit `data/` (zoekwoorden, cluster, interne links, eigen bijdrage, vervangen voorbeeldartikel, opmerkingen), weigert issues waar de writer niet mee kan werken, slaat pagina's over die al een issue hebben en zet na het aanmaken `status: issue-open` en `issue` in `data/pages.json`.

Jij levert wat het script niet uit `data/` kan halen: de SERP-samenvatting, producten met EAN en bronnen. Dat geef je mee in een JSON-bestand buiten de repo (bijvoorbeeld `/tmp/planner-2026-12-21.json`).

## Stappen

1. `git pull`, daarna `node scripts/check-keyword-data.mjs`. Faalt die, stop en meld het.
2. Droge run: `node scripts/plan-issues.mjs`. Dat toont welke pagina's aan de beurt zijn (de week vanaf de eerstvolgende maandag, plus achterstand). Met `--week 2027-01-04` kies je een andere week, met `--ids a,b` losse pagina's.
3. Per pagina die aan de beurt is, de **SERP-controle** (Google.nl) met SE Ranking (MCP, alleen `DATA_`-tools):
   - `DATA_getSerpResults` voor het hoofdzoekwoord. Loopt de call in een timeout, dien dan niet opnieuw in: haal het resultaat op met `DATA_getSerpTasks` en `DATA_getSerpTaskResults(task_id)`. Doe de calls na elkaar (rate limit). Een SERP kost ongeveer 10.000 tokens, bekijk dus alleen de pagina's van deze run.
   - Noteer de top 10 met paginatype (beste-lijst, koopgids, webwinkel, recept, forum, ...), vat samen wat er staat, en schrijf op wat de resultaten missen (`gap`). Dat is de basis voor de eigen bijdrage.
   - Bepaal de intentie uit de resultaten. Wijkt die af van `data/`, dan staat dat in het issue en volgt de writer de SERP.
   - Mensen vragen ook: `DATA_getKeywordQuestions`, alleen als dat past bij de pagina.
   - Verzin niets. Kon je de SERP niet ophalen, laat `serp` weg: het script blokkeert die pagina.
4. **Producten** (beste-lijsten en waar commerciële fit hoog is): alleen producten met een EAN die je uit bol-data of de productpagina kunt halen. Nooit een EAN uit je geheugen, nooit een gok. Met bol-gegevens in de omgeving zoek je kandidaten met `node --env-file=.env scripts/bol-lookup.mjs --search "<trefwoord>"` en controleer je elke gekozen EAN met `scripts/bol-lookup.mjs <ean>` (naam, prijs, aanbod). Zijn de gegevens er niet en vind je geen betrouwbare EAN's, laat `products` weg. Een beste-lijst heeft minstens 3 geldige EAN's nodig en wordt anders geblokkeerd; meld dat, want dan moet de planning of de bron van de EAN's veranderen.
5. **Bronnen** bij `health: true`: Voedingscentrum, EFSA, NVWA, RIVM, Europees claimsregister, peer-reviewed. Geen affiliate-blogs of webshops. Vind je er geen, laat `sources` weg; de writer zoekt dan zelf of stopt.
6. Schrijf het JSON-bestand (formaat hieronder) en draai opnieuw droog: `node scripts/plan-issues.mjs --enrich /tmp/planner-2026-12-21.json`. Lees de briefs door, en let op GEBLOKKEERD-regels.
7. Maak de issues met `--create`: `node scripts/plan-issues.mjs --enrich /tmp/planner-2026-12-21.json --create`. Het script maakt de labels `content-brief`, `type:<type>` en `gezondheid` zelf aan. Draai `node scripts/check-keyword-data.mjs` opnieuw.
8. Zet de wijziging in `data/pages.json` in een kleine PR op de branch `claude/planner-week-2026-12-21` met als titel "Planner: issues voor week van 21 december". De PR bevat alleen `data/pages.json`. Noem in de beschrijving de issues, de geblokkeerde pagina's en waarom.
9. Meld het resultaat: welke issues zijn aangemaakt (met nummer), welke pagina's geblokkeerd zijn en wat ervoor nodig is, en waar de SERP afweek van de keyword-data.

## Formaat van het enrich-bestand

```json
{
  "theepot-kopen": {
    "serp": {
      "checkedAt": "2026-12-21",
      "intent": "commercial",
      "summary": "Vooral webwinkels en twee koopgidsen. De gidsen sommen materialen op zonder keuzehulp.",
      "top": [
        { "position": 1, "url": "https://voorbeeld.nl/theepotten", "title": "Theepotten kopen", "type": "webwinkel" }
      ],
      "gap": "Geen van de gidsen koppelt materiaal aan hoe je thee zet.",
      "peopleAlsoAsk": ["Welke theepot is het beste voor losse thee?"]
    },
    "angle": "Optioneel: een scherpere eigen invalshoek dan het voorstel in data/pages.json.",
    "products": [
      { "name": "Productnaam uit bol-data", "ean": "13 cijfers", "note": "Waarom dit kandidaat is" }
    ],
    "sources": [
      { "title": "Voedingscentrum: Kruidenthee", "url": "https://www.voedingscentrum.nl/..." }
    ]
  }
}
```

`serp` is verplicht met minstens 3 resultaten in `top` (`checkedAt`, `intent`, `summary`, `gap`). `intent` is een van `informational`, `commercial`, `transactional`, `navigational`. De rest is optioneel, behalve de producten bij een beste-lijst.

## Regels

- Een pagina krijgt hooguit één issue. Het script herkent bestaande issues aan `<!-- planner:page-id=… -->` in de tekst en slaat ze over. Maak nooit met de hand een tweede.
- De planner wijzigt de planning niet. Loopt een week vast op geblokkeerde pagina's, stel dan een andere volgorde voor in de PR of in je melding. Stijn beslist.
- Dezelfde eerlijkheid als in `affiliate-content-rules`: geen verzonnen SERP-resultaten, EAN's, bronnen of cijfers. Weet je iets niet, laat het weg en laat het script blokkeren.
- Issues zijn openbaar (de repo is publiek). Zet er geen persoonlijke gegevens of interne afspraken in, alleen de brief.
- De writer sluit het issue via zijn PR en zet de status op `pr-open`; de rest van de keten staat in AGENTS.md.

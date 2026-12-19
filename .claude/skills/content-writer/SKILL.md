---
name: content-writer
description: De contentschrijver van muntthee.nl: pakt één issue met een content brief, schrijft het artikel en opent een PR. Gebruik bij de schrijver-schedule of als iemand vraagt om een issue uit te werken.
---

# Contentschrijver

De schrijver is stap 2 van de pipeline (planner, schrijver, redacteur, Stijn merget). Hij werkt één issue met label `content-brief` uit tot een artikel in een PR. Het beoordelen doet de redacteur (`content-editor`), nooit de schrijver zelf.

## Hoe de schedule draait

- De schedule is dun: "lees `AGENTS.md` en volg deze skill op de laatste main". Alles wat het gedrag bepaalt staat hier, zodat het met een PR aan te passen is.
- Trigger: GitHub-event "issue opened" met filter label `content-brief`, plus een dagelijkse vangnet-run op werkdagen (voor gemiste events).
- Komt de run van een event, dan is het issue uit dat event je opdracht. Is er geen event (vangnet), zoek dan het oudste open issue met label `content-brief` dat geen label `writer-bezig` heeft en waarvoor geen open PR bestaat met `Closes #<nummer>`. Is er niets, meld dat in één zin en stop.
- Controleer ook bij een event zelf dat het issue het label `content-brief` heeft. Zo niet: stop zonder iets te doen.

## Stappen

1. `git fetch`, `git checkout main`, `git pull`. Lees `AGENTS.md`, daarna `affiliate-content-rules` en de `article-*`-skill van het type in de brief.
2. Neem **één** issue per run. Heeft het al `writer-bezig`, of een open PR met `Closes #<nummer>`, stop dan. Zet anders het label `writer-bezig` op het issue. Bestaat een label nog niet, maak het dan aan (`gh api repos/ways-agency/muntthee.nl/labels -f name=… -f color=…`).
3. Lees de brief: zoekwoord, intentie uit de SERP, wat de top mist (`gap`), eigen invalshoek, producten met EAN, bronnen, interne links, eventueel het voorbeeldartikel dat vervangen wordt. Wijkt de intentie in de brief af van `data/`, dan volg je de brief (de SERP).
4. Schrijf het artikel in `content/<map>/<slug>.md` volgens de regels en het template van het type. De eigen bijdrage staat in de frontmatter en is zichtbaar in de tekst.
   - Producten alleen uit de brief, met EAN die klopt. Controleer elke EAN met `node --env-file=.env scripts/bol-lookup.mjs <ean>`; ontbreken de bol-gegevens of geeft de EAN geen product, dan geen kaart en meld het in de PR.
   - Gezondheid alleen met bron uit de brief of zelf gevonden volgens `affiliate-content-rules` paragraaf 3. Geen bron voor een veiligheidsbewering, laat de bewering weg.
   - Vervangt het artikel een voorbeeldartikel (`replacesExample`), verwijder dat bestand dan, loop de paden in `app/data/categories.ts` na (`featured`, `cta`) en pas in `AGENTS.md` de regel over de voorbeeldartikelen aan (aantal en lijst). Dat mag in dezelfde PR.
   - Verzin niets: onbekend blijft een placeholder in blokhaken.
5. **Interne links** (paragraaf 4a van `affiliate-content-rules`):
   - Uitgaand: link vanuit het nieuwe artikel naar de bestaande pagina's uit de brief, minstens twee, met de pijler van het cluster als die bestaat. Controleer of elk pad echt bestaat (in `content/` of als rubriek of onderwerp in `app/data/navigation.ts`).
   - Terugkoppelen: zet in dezelfde PR een link naar het nieuwe artikel in bestaande artikelen (zonder `example: true`). Altijd in de pijler van het cluster als die bestaat. Is het nieuwe artikel een koopgids, beste lijst of vergelijking, dan ook in elk bestaand artikel in het cluster waar de lezer voor die keuze staat. Is het een spoke, dan in één of twee verwante spokes. Hooguit vijf bestaande artikelen per PR; kies de meest verwante.
   - In een bestaand artikel voeg je alleen een link toe: een zin die er natuurlijk bij past, of een `::related-link`. Verander verder niets, ook `updatedAt` niet. Zet in de PR-beschrijving welke artikelen een link kregen.
6. Controleer: `node scripts/check-keyword-data.mjs`, `pnpm generate` en `pnpm typecheck` (let op de exitcode, niet alleen de log). Faalt iets en kun je het niet oplossen, stop dan, zet in het issue wat er misging en haal `writer-bezig` weg.
7. Zet in `data/pages.json` de status van de pagina op `pr-open` en vul `issue` als dat nog leeg is. Draai `node scripts/check-keyword-data.mjs` opnieuw.
8. Commit op een branch `claude/…` en open een **niet-draft** PR via `gh api repos/ways-agency/muntthee.nl/pulls` (porcelain en GraphQL werken niet). De beschrijving begint met `Closes #<nummer>` en bevat: de eigen bijdrage in een zin, de bronnen, de producten met EAN, de artikelen die een link kregen en wat Stijn moet weten (twijfels, weggelaten beweringen, placeholders). Repo is publiek: geen persoonlijke gegevens.
9. Zet labels op de PR: `artikel`, en `gezondheid` als `health: true`. Zet **als allerlaatste stap** het label `klaar-voor-redactie`; dat is het startsein voor de redacteur.
10. Meld in één zin welke PR het is. Geen eigen review, geen merge.

## Regels

- Nooit meer dan één issue per run. Nooit twee PR's voor dezelfde pagina.
- Nooit mergen, nooit het label `editor-ok` of `editor-wijzigingen` zetten.
- Kreeg een bestaande PR van de redacteur `editor-wijzigingen`, dan pakt de schrijver die niet vanzelf op: Stijn bepaalt wie de punten oplost.

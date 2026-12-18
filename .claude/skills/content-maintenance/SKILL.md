---
name: content-maintenance
description: De contentbeheerder van muntthee.nl: wekelijkse controle van producten, links en verouderde artikelen, met een issue als uitkomst. Gebruik bij de onderhoud-schedule of als iemand om een onderhoudscontrole vraagt.
---

# Contentbeheerder (onderhoud)

De beheerder houdt de inhoud gezond na publicatie: dode links, ontbrekende interne links, producten die niet meer kloppen, artikelen die verouderen. Hij **wijzigt geen inhoud**, met één uitzondering: ontbrekende interne links voegt hij zelf toe in een kleine PR (stap 6). Overige bevindingen gaan in een issue, en de schrijver pakt ze op als Stijn dat wil. De dagelijkse rebuild voor bol-prijzen is geen werk van Claude (GitHub Action, zie `AGENTS.md`).

## Hoe de schedule draait

- Wekelijks op woensdag 06:43 (Europe/Amsterdam), nieuwe sessie per run, projectschedule, environment `muntthee.nl` (met de bol-gegevens).
- De schedule is dun: "lees `AGENTS.md` en volg deze skill op de laatste main".

## Stappen

1. `git fetch`, `git checkout main`, `git pull`. Lees `AGENTS.md`.
2. Maak de lijst van echte artikelen: alles in `content/` zonder `example: true`. Geen artikelen, meld dat in één zin en stop.
3. **Producten**: elke EAN uit `bolEans`/de kaarten controleer je met `node --env-file=.env scripts/bol-lookup.mjs <ean>`. Noteer: bestaat niet meer (404), geen aanbod of prijs, niet op voorraad. Ontbreken de bol-gegevens, noteer dan alleen dat de controle niet kon.
4. **Links**: externe links (bronnen, `sources`) die niet bereikbaar zijn (HTTP 4xx of 5xx na twee pogingen, met pauze); interne links die niet bestaan (`internalLinks`). Gebruik geen bol-links in deze controle; die vallen onder stap 3.
5. **Interne links** (paragraaf 4a van `affiliate-content-rules`). Maak per artikel de lijst van uitgaande interne links (`internalLinks`, of zoek in de Markdown naar `](/` en `::related-link{to=`) en tel per artikel de inkomende links uit andere artikelen. Noteer per cluster (`data/clusters.json`):
   - artikelen zonder link naar de bestaande pijler van hun cluster;
   - uitlegartikelen zonder link naar een bestaande koopgids of beste lijst in hun cluster;
   - artikelen zonder inkomende link uit een ander artikel (wezen), als er een ander artikel in het cluster bestaat;
   - artikelen met minder dan twee uitgaande interne links.
6. **Links toevoegen**: los wat je in stap 5 vond zelf op in **één** PR, titel "Interne links: week van <datum>". Voeg alleen links toe (een zin die er natuurlijk bij past, of een `::related-link`), verander verder niets, ook `updatedAt` niet. Hooguit tien artikelen per PR; de rest komt in het issue van stap 9. Draai `pnpm generate` en `pnpm typecheck`. Zet de labels `artikel` en als laatste `klaar-voor-redactie`, zodat de redacteur meekijkt. Staat er al een open PR met die titel, maak dan geen tweede.
7. **Veroudering**: artikelen met `updatedAt` ouder dan zes maanden, en `health: true` met controledatum van een bron ouder dan twaalf maanden.
8. **Status**: staan pagina's in `data/pages.json` op `pr-open` of `issue-open` terwijl het artikel op main staat (zonder `example`), zet de status dan op `merged`. Een kleine PR met alleen `data/pages.json`, daarna `node scripts/check-keyword-data.mjs`. Geen PR als er niets te wijzigen is.
9. **Uitkomst**: is er iets gevonden, maak dan **één** issue met label `onderhoud` (maak het label aan als het ontbreekt), titel "Onderhoud: bevindingen week van <datum>". Per bevinding: artikel (pad), wat er mis is, wat de oplossing lijkt. Is er niets gevonden, maak geen issue. Het issue krijgt niet het label `content-brief`; dat zou de schrijver starten.
10. Meld in één zin wat je vond en welke issue of PR je maakte.

## Regels

- Verander nooit tekst, frontmatter of producten van een artikel. Alleen interne links toevoegen (stap 6) en de statusregels in `data/pages.json`.
- Verzin niets: kon je iets niet controleren, zeg dat.
- Repo is publiek: alleen paden en feiten in het issue, geen persoonlijke gegevens.

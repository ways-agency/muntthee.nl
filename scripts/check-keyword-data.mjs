// Controleert data/*.json op verwijzingen en regels. Geen afhankelijkheden: node scripts/check-keyword-data.mjs
import { readFileSync } from 'node:fs'

const read = name => JSON.parse(readFileSync(new URL(`../data/${name}.json`, import.meta.url), 'utf8'))
const pages = read('pages')
const clusters = read('clusters')
const keywords = read('keywords')
const planning = read('planning')
const meta = read('meta')

const errors = []
const fail = msg => errors.push(msg)

const pageIds = new Set(pages.map(p => p.id))
if (pageIds.size !== pages.length) fail('dubbele pagina-id')
const paths = new Set(pages.map(p => p.path))
if (paths.size !== pages.length) fail('dubbel pagina-pad')

const types = ['best-of', 'comparison', 'buyers-guide', 'explainer']
const intents = ['informational', 'commercial', 'transactional', 'navigational']
const statuses = meta.definitions.status

for (const p of pages) {
  if (!p.path.startsWith('/') || !p.path.endsWith('/')) fail(`${p.id}: pad moet met / beginnen en eindigen`)
  if (!types.includes(p.type)) fail(`${p.id}: onbekend type ${p.type}`)
  if (!intents.includes(p.intent)) fail(`${p.id}: onbekende intentie ${p.intent}`)
  if (!statuses.includes(p.status)) fail(`${p.id}: onbekende status ${p.status}`)
  if (!p.ownContribution) fail(`${p.id}: ownContribution ontbreekt`)
  if (!clusters.some(c => c.id === p.cluster)) fail(`${p.id}: onbekend cluster ${p.cluster}`)
  if (p.status === 'planned' && !p.plannedWeek) fail(`${p.id}: gepland zonder week`)
  if (p.issue !== undefined && !Number.isInteger(p.issue)) fail(`${p.id}: issue moet een nummer zijn`)
  if (p.status === 'issue-open' && p.issue === undefined) fail(`${p.id}: status issue-open zonder issuenummer`)
  if (clusters.some(c => c.hubPath === p.path)) fail(`${p.id}: pad is een onderwerp uit de navigatie`)
}

for (const c of clusters) {
  const members = pages.filter(p => p.cluster === c.id)
  const pillars = members.filter(p => p.role === 'pillar')
  if (pillars.length !== 1 || pillars[0].id !== c.pillar) fail(`${c.id}: moet precies één pijler hebben (${c.pillar})`)
  if (c.spokeCount !== members.length - 1) fail(`${c.id}: spokeCount klopt niet`)
}

const kwSeen = new Set()
for (const k of keywords) {
  if (kwSeen.has(k.keyword)) fail(`dubbel keyword: ${k.keyword}`)
  kwSeen.add(k.keyword)
  if (k.pageId && !pageIds.has(k.pageId)) fail(`${k.keyword}: onbekende pagina ${k.pageId}`)
  if (k.kind === 'skipped' && !k.skipReason) fail(`${k.keyword}: skip zonder reden`)
}
for (const p of pages) {
  const primary = keywords.filter(k => k.pageId === p.id && k.kind === 'primary')
  if (primary.length !== 1 || primary[0].keyword !== p.primaryKeyword) fail(`${p.id}: precies één primair keyword nodig`)
  const sum = (primary[0]?.volume ?? 0) + keywords.filter(k => k.pageId === p.id && k.kind === 'related').reduce((a, k) => a + (k.volume ?? 0), 0)
  if (sum !== p.volume) fail(`${p.id}: volume ${p.volume} klopt niet met keywords (${sum})`)
}

const scheduled = planning.weeks.flatMap(w => w.pages)
for (const w of planning.weeks) {
  if (w.pages.length < 2 || w.pages.length > 3) fail(`week ${w.start}: 2 tot 3 pagina's per week`)
  for (const id of w.pages) {
    const p = pages.find(x => x.id === id)
    if (!p) fail(`planning: onbekende pagina ${id}`)
    else if (p.plannedWeek !== w.start) fail(`planning: ${id} staat in week ${w.start} maar plannedWeek is ${p.plannedWeek}`)
  }
}
if (new Set(scheduled).size !== scheduled.length) fail('planning: pagina in meerdere weken')
for (const id of planning.unscheduled) if (scheduled.includes(id)) fail(`planning: ${id} staat ook ongepland`)
if (scheduled.length + planning.unscheduled.length !== pages.length) fail('planning dekt niet alle pagina\'s')

const launch = planning.launch
if (launch) {
  for (const id of launch.pages) if (!pageIds.has(id)) fail(`launch: onbekende pagina ${id}`)
  const resolved = new Set(launch.examplesResolvedByLaunch)
  for (const ex of launch.examplesToResolve) if (!resolved.has(ex)) fail(`launch: voorbeeldartikel ${ex} is niet vervangen voor de launch`)
  const launchPages = pages.filter(x => launch.pages.includes(x.id))
  for (const p of launchPages) if (!p.category) fail(`launch: ${p.id} heeft geen category`)
  // Criterium: elk onderwerp (category) waar een pagina voor gepland is, heeft minstens één pagina in de launch-set.
  const computed = {}
  for (const p of launchPages) computed[p.category] = (computed[p.category] ?? 0) + 1
  for (const c of new Set(pages.map(x => x.category))) if (!computed[c]) fail(`launch: onderwerp ${c} heeft geen pagina in de launch-set`)
  if (JSON.stringify(Object.entries(computed).sort()) !== JSON.stringify(Object.entries(launch.coverage).sort())) fail('launch: coverage klopt niet met de pagina\'s in de launch-set')
  if (launch.pageCount !== launch.pages.length) fail('launch: pageCount klopt niet')
}

if (errors.length) {
  console.error(errors.join('\n'))
  process.exit(1)
}
console.log(`OK: ${clusters.length} clusters, ${pages.length} pagina's, ${keywords.length} keywords, ${scheduled.length} gepland`)

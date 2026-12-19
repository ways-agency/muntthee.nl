// De planner: maakt uit data/ GitHub-issues met een content brief voor de writer.
// Geen afhankelijkheden (alleen node en, voor --create, de gh-cli).
//
//   node scripts/plan-issues.mjs                          droge run: toont de briefs voor de komende week
//   node scripts/plan-issues.mjs --week 2027-01-04        een andere week (maandag)
//   node scripts/plan-issues.mjs --ids theepot-kopen      losse pagina's, ongeacht de week
//   node scripts/plan-issues.mjs --enrich /tmp/week.json  SERP-samenvatting, producten en bronnen erbij
//   node scripts/plan-issues.mjs --enrich f.json --create maakt de issues en zet status op issue-open in data/pages.json
//   node scripts/plan-issues.mjs --json                   briefs als JSON (titel, labels, body)
//
// De enrich-file wordt per run door de planner gemaakt (niet in de repo): zie .claude/skills/content-planner/.
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'

const root = new URL('../', import.meta.url)
const read = name => JSON.parse(readFileSync(new URL(`data/${name}.json`, root), 'utf8'))
const pages = read('pages')
const clusters = read('clusters')
const keywords = read('keywords')
const planning = read('planning')

const args = process.argv.slice(2)
const flag = name => args.includes(`--${name}`)
const option = name => {
  const i = args.indexOf(`--${name}`)
  return i === -1 ? null : args[i + 1]
}

const repo = option('repo') ?? 'ways-agency/muntthee.nl'
const marker = id => `<!-- planner:page-id=${id} -->`
const intents = ['informational', 'commercial', 'transactional', 'navigational']
const skills = {
  'best-of': 'article-best-x',
  'comparison': 'article-comparison',
  'buyers-guide': 'article-buyers-guide',
  'explainer': 'article-explainer',
}

const isoDate = d => d.toISOString().slice(0, 10)
const defaultWeek = () => {
  // Maandag op of na vandaag: draait de schedule op maandag, dan is dat de huidige week.
  const d = new Date()
  d.setUTCDate(d.getUTCDate() + ((8 - d.getUTCDay()) % 7))
  return isoDate(d)
}

const validEan = e => {
  if (!/^\d{13}$/.test(e)) return false
  const sum = [...e.slice(0, 12)].reduce((s, d, i) => s + Number(d) * (i % 2 ? 3 : 1), 0)
  return (10 - (sum % 10)) % 10 === Number(e[12])
}

const filePath = p => `content${p.path.replace(/\/$/, '')}.md`
const pageExists = p => existsSync(new URL(filePath(p), root))
const byId = id => pages.find(p => p.id === id)
const volume = n => (n ?? 0).toLocaleString('nl-NL')
const cell = s => String(s ?? '').replace(/\|/g, '\\|').replace(/\n/g, ' ')

// Welke pagina's: gepland en aan de beurt (inclusief achterstand), of expliciet gekozen.
const fatal = msg => { console.error(msg); process.exit(1) }
if (flag('create') && flag('json')) fatal('--create en --json sluiten elkaar uit')
const week = option('week') ?? defaultWeek()
if (!/^\d{4}-\d{2}-\d{2}$/.test(week) || new Date(`${week}T00:00:00Z`).getUTCDay() !== 1) fatal(`--week moet een maandag zijn (JJJJ-MM-DD): ${week}`)
const ids = option('ids')?.split(',')
const priorityRank = { high: 0, medium: 1, low: 2 }
const selected = ids
  ? ids.map(id => byId(id) ?? fatal(`Onbekende pagina: ${id}`))
  : pages
    .filter(p => p.status === 'planned' && p.plannedWeek && p.plannedWeek <= week)
    .sort((a, b) => a.plannedWeek.localeCompare(b.plannedWeek) || priorityRank[a.priority] - priorityRank[b.priority])

const enrichFile = option('enrich')
const enrich = enrichFile ? JSON.parse(readFileSync(enrichFile, 'utf8')) : {}
for (const id of Object.keys(enrich)) if (!byId(id)) fatal(`Onbekende pagina in het enrich-bestand: ${id}`)

// Interne links: cluster eerst (bestaande pagina's voor, dan grootste volume, maximaal 8), daarna dezelfde rubriek (maximaal 3).
const linkTargets = p => {
  const cluster = clusters.find(c => c.id === p.cluster)
  const rank = (a, b) => pageExists(b) - pageExists(a) || b.volume - a.volume
  const pillar = p.role === 'pillar' ? [] : [byId(cluster.pillar)]
  const spokes = cluster.spokes.filter(id => id !== p.id).map(byId).sort(rank).slice(0, 8)
  const sameCategory = pages
    .filter(x => x.category === p.category && x.cluster !== p.cluster)
    .sort(rank)
    .slice(0, 3)
  return [
    ...pillar.map(x => ({ page: x, why: 'pijler van het cluster (verplicht)' })),
    ...spokes.map(x => ({ page: x, why: 'zelfde cluster' })),
    ...sameCategory.map(x => ({ page: x, why: 'zelfde rubriek' })),
  ]
}

// Blokkades: zonder deze gegevens kan de writer de skill niet volgen (zie "Invoer" in de article-skills).
const blockers = (p, e) => {
  const out = []
  const s = e?.serp
  if (!s) out.push('SERP-samenvatting ontbreekt (serp)')
  else {
    if (!s.checkedAt) out.push('serp.checkedAt ontbreekt')
    if (!intents.includes(s.intent)) out.push(`serp.intent moet een van ${intents.join(', ')} zijn`)
    if (!s.summary) out.push('serp.summary ontbreekt')
    if (!s.gap) out.push('serp.gap ontbreekt (wat missen de huidige resultaten?)')
    if (!Array.isArray(s.top) || s.top.length < 3) out.push('serp.top heeft minder dan 3 resultaten')
  }
  for (const pr of e?.products ?? []) if (!validEan(pr.ean)) out.push(`ongeldige EAN ${pr.ean} (${pr.name})`)
  if (p.type === 'best-of' && (e?.products ?? []).filter(pr => validEan(pr.ean)).length < 3) {
    out.push('beste-lijst heeft minstens 3 producten met geldige EAN nodig (products)')
  }
  return out
}

const brief = (p, e) => {
  const cluster = clusters.find(c => c.id === p.cluster)
  const kw = keywords.filter(k => k.pageId === p.id)
  const list = kind => kw.filter(k => k.kind === kind)
  const s = e?.serp
  const L = []
  const add = (...lines) => L.push(...lines)

  add(marker(p.id), '',
    `Automatisch gemaakt door de planner uit \`data/\` (pagina-id \`${p.id}\`). Schrijf het artikel volgens de skill \`${skills[p.type]}\`, na \`affiliate-content-rules\`.`, '',
    '## Samenvatting', '',
    `- **Hoofdzoekwoord:** ${p.primaryKeyword} (${volume(p.volume)} zoekopdrachten per maand voor de pagina, moeilijkheid ${p.difficulty})`,
    `- **Paginatype:** \`${p.type}\`, skill \`${skills[p.type]}\``,
    `- **Pad:** \`${p.path}\`, bestand \`${filePath(p)}\``,
    `- **Rubriek (\`category\`):** \`${p.category}\``,
    `- **Cluster:** ${cluster.title} (${p.role === 'pillar' ? 'pijler' : 'spoke'}, \`cluster: ${p.cluster}\`)`,
    `- **Werktitel:** ${p.workingTitle}`,
    `- **Gepland voor week van:** ${p.plannedWeek ?? 'nog niet ingepland'}, prioriteit ${p.priority}${planning.launch.pages.includes(p.id) ? ', onderdeel van de launch-set' : ''}`,
    `- **Gezondheid:** ${p.health ? '**ja**, zet `health: true`, bron bij elke stelling, sluit af met `::health-note`' : 'nee (raakt de tekst toch aan gezondheid, dan gelden dezelfde regels)'}`,
    `- **Passen er bol-producten bij:** ${p.commercialFit} (inschatting)`, '')

  add('## Intentie en SERP', '')
  if (s) {
    const differs = s.intent !== p.intent
    add(`Gecontroleerd op ${s.checkedAt} (Google.nl). **Intentie volgens de SERP: ${s.intent}**${differs ? `. Dit wijkt af van de keyword-data (${p.intent}); volg de SERP.` : '.'}`, '', s.summary, '',
      '| # | Resultaat | Type |', '|---|---|---|',
      ...s.top.map((r, i) => `| ${r.position ?? i + 1} | ${cell(r.title)} (${cell(r.url)}) | ${cell(r.type)} |`), '',
      `**Wat missen de huidige resultaten:** ${s.gap}`, '')
    if (s.peopleAlsoAsk?.length) add('**Mensen vragen ook:**', ...s.peopleAlsoAsk.map(q => `- ${q}`), '')
  } else {
    add('**Nog niet gecontroleerd.** De writer stopt en vraagt hierom in dit issue (zie skill, "Invoer").', '')
  }
  add(`Intentie in de keyword-data: ${p.intent}, gebaseerd op ${p.intentBasis === 'serp' ? 'de SERP' : 'het zoekwoord en SE Ranking, niet op de SERP'}.`, '')

  add('## Eigen bijdrage (voorstel)', '', e?.angle ?? p.ownContribution, '',
    'Dit is een voorstel. Kijk naar de SERP hierboven, scherp de invalshoek aan en benoem hem zichtbaar in de tekst. Geen eigen bijdrage, geen PR (veld `ownContribution` in de frontmatter, in eigen woorden).', '')

  add('## Zoekwoorden', '',
    `- Primair: **${p.primaryKeyword}** (${volume(list('primary')[0]?.volume)})`,
    ...list('related').map(k => `- Ook beantwoorden: ${k.keyword} (${volume(k.volume)})`),
    ...(list('variant').length ? [`- Varianten, gebruik ze gewoon in de tekst: ${list('variant').map(k => k.keyword).join(', ')}`] : []),
    ...(list('head').length ? [`- Kopterm(en), niet als doel: ${list('head').map(k => `${k.keyword} (${volume(k.volume)}, moeilijkheid ${k.difficulty})`).join(', ')}`] : []),
    '')

  add('## Producten', '')
  if (e?.products?.length) {
    add('| Product | EAN | Opmerking |', '|---|---|---|',
      ...e.products.map(pr => `| ${cell(pr.name)} | ${pr.ean} | ${cell(pr.note)} |`), '',
      'Gebruik alleen deze EAN\'s in `::bol-card` en in de frontmatter (`products`). Naam, specificaties en prijs komen uit de bol-data, niet uit dit issue.')
  } else {
    add('Geen producten aangeleverd. Schrijf zonder `::bol-card`: een product zonder geldige EAN krijgt geen kaart en geen link.')
  }
  add('')

  add('## Interne links', '',
    'Link naar de pagina\'s hieronder die al bestaan (minstens twee, met de pijler als die bestaat). Een pagina die nog niet bestaat linkt de checker als fout: laat die link weg. Zet daarna in bestaande artikelen een link naar deze pagina (terugkoppelen, zie skill content-writer).', '',
    ...linkTargets(p).map(({ page, why }) => `- \`${page.path}\` (${page.workingTitle}), ${why}, ${pageExists(page) ? 'bestaat' : 'bestaat nog niet'}`), '')

  if (p.health || e?.sources?.length) {
    add('## Bronnen voor gezondheid', '')
    if (e?.sources?.length) add(...e.sources.map(b => `- ${b.title}: ${b.url}`), '', 'Controleer de bronnen zelf voordat je ze in `sources` zet (titel, url, controledatum). Staat een bewering niet in een bron, laat haar weg.')
    else add('De planner vond nog geen bronnen. Zoek ze zelf (Voedingscentrum, EFSA, NVWA, RIVM, claimsregister) of stop en meld het hier. Veiligheidsinformatie komt alleen uit een bron.')
    add('')
  }

  if (p.replacesExample) {
    add('## Voorbeeldartikel vervangen', '',
      `Dit artikel vervangt het voorbeeld \`${p.replacesExample}\` (\`example: true\`, nep-EAN's). Vervang de inhoud, haal \`example\` weg en loop daarna de paden in \`app/data/categories.ts\` (\`featured\`, \`cta\`) na.`, '')
  }

  const notes = [p.note, cluster.note].filter(Boolean)
  if (notes.length) add('## Let op', '', ...notes.map(n => `- ${n}`), '')

  add('## Klaar als', '',
    '- [ ] Frontmatter volledig (`publishedAt` en `updatedAt` met de datum van de PR, nooit de berekende velden)',
    `- [ ] \`cluster: ${p.cluster}\`, \`category: ${p.category}\`, \`primaryKeyword\` en \`intent\` kloppen met dit issue`,
    '- [ ] Eigen bijdrage zichtbaar in de tekst en in `ownContribution`',
    '- [ ] Regels uit `affiliate-content-rules` gevolgd (eerlijk "op basis van onderzoek", geen verboden zinnen, gezondheid alleen met bron)',
    '- [ ] Alleen interne links naar bestaande pagina\'s',
    '- [ ] `pnpm generate` slaagt',
    `- [ ] PR sluit dit issue (\`Closes #…\`) en zet \`status\` van \`${p.id}\` in \`data/pages.json\` op \`pr-open\``)

  return {
    id: p.id,
    title: `Schrijf: ${p.workingTitle}`,
    labels: ['content-brief', `type:${p.type}`, ...(p.health ? ['gezondheid'] : [])],
    body: L.join('\n'),
  }
}

const gh = (path, { method = 'GET', body } = {}) => {
  const out = execFileSync('gh', ['api', '-X', method, path, ...(body ? ['--input', '-'] : [])], {
    input: body ? JSON.stringify(body) : undefined,
    encoding: 'utf8',
  })
  return out ? JSON.parse(out) : null
}

const existingBriefs = () => {
  const found = new Map()
  for (let page = 1; ; page++) {
    const batch = gh(`repos/${repo}/issues?labels=content-brief&state=all&per_page=100&page=${page}`)
    for (const issue of batch) {
      const m = issue.body?.match(/<!-- planner:page-id=(\S+) -->/)
      if (m && !issue.pull_request) found.set(m[1], issue.number)
    }
    if (batch.length < 100) return found
  }
}

// Bij --create eerst kijken welke pagina's al een issue hebben (marker in de tekst): die krijgen geen tweede
// en worden niet als geblokkeerd gemeld. Bleef de status in data/ achter, dan herstelt het script die.
const create = flag('create')
const existing = create ? existingBriefs() : new Map()
let changed = false
const ready = []
const skipped = []
for (const p of selected) {
  if (existing.has(p.id)) {
    console.log(`Overgeslagen, issue bestaat al (#${existing.get(p.id)}): ${p.id}`)
    if (['idea', 'planned'].includes(p.status)) { p.status = 'issue-open'; p.issue = existing.get(p.id); changed = true }
    continue
  }
  // Een pagina die verder is dan een issue (pr-open, merged, live) krijgt geen nieuw issue.
  if (!['idea', 'planned'].includes(p.status)) { console.log(`Overgeslagen, status is ${p.status}: ${p.id}`); continue }
  const e = enrich[p.id]
  const problems = blockers(p, e)
  if (problems.length) skipped.push({ page: p, problems })
  else ready.push(brief(p, e))
}

if (flag('json')) {
  console.log(JSON.stringify({ week, ready, skipped: skipped.map(s => ({ id: s.page.id, problems: s.problems })) }, null, 2))
} else if (!create) {
  console.log(`Planner, droge run voor week van ${week}: ${selected.length} pagina('s) aan de beurt, ${ready.length} klaar voor een issue.\n`)
  for (const b of ready) console.log(`${'='.repeat(72)}\n${b.title}\nlabels: ${b.labels.join(', ')}\n${'='.repeat(72)}\n${b.body}\n`)
  for (const s of skipped) console.log(`GEBLOKKEERD ${s.page.id}:\n${s.problems.map(x => `  - ${x}`).join('\n')}\n`)
}

if (create) {
  if (ready.length) {
    for (const label of ['content-brief', 'type:best-of', 'type:comparison', 'type:buyers-guide', 'type:explainer', 'gezondheid']) {
      try { gh(`repos/${repo}/labels`, { method: 'POST', body: { name: label, color: '5b8c6a' } }) } catch { /* bestaat al */ }
    }
  }
  try {
    for (const b of ready) {
      const issue = gh(`repos/${repo}/issues`, { method: 'POST', body: { title: b.title, body: b.body, labels: b.labels } })
      console.log(`#${issue.number} ${b.title} ${issue.html_url}`)
      const page = byId(b.id)
      page.status = 'issue-open'
      page.issue = issue.number
      changed = true
    }
  } finally {
    // Ook bij een fout midden in de rij vastleggen wat al is aangemaakt.
    if (changed) writeFileSync(new URL('data/pages.json', root), `${JSON.stringify(pages, null, 2)}\n`)
  }
  for (const s of skipped) console.log(`GEBLOKKEERD ${s.page.id}: ${s.problems.join('; ')}`)
}

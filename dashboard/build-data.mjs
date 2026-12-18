// Maakt data.json voor het dashboard (dashboard/index.html) uit de repo en GitHub.
// Geen afhankelijkheden. Gebruik: node dashboard/build-data.mjs [uitvoermap]   (standaard dashboard/out)
//
// Bronnen: data/*.json (keyword-analyse en planning), de frontmatter en ::bol-card-blokken in content/,
// de onderwerpen in app/data/navigation.ts, en open issues en PR's via `gh api` (overgeslagen als gh ontbreekt).
// De status van een pagina is die uit data/pages.json, tenzij de repo laat zien dat hij verder is
// (issue met planner-marker, open PR die het issue sluit, artikel in content/). Zo loopt het dashboard
// niet achter als pages.json nog niet is bijgewerkt; de verschillen staan in `statusLag`.
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const REPO_SLUG = 'ways-agency/muntthee.nl'
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const out = resolve(process.argv[2] ?? join(root, 'dashboard', 'out'))
const read = name => JSON.parse(readFileSync(join(root, 'data', `${name}.json`), 'utf8'))

const meta = read('meta')
const clusters = read('clusters')
const pages = read('pages')
const keywords = read('keywords')
const planning = read('planning')

// --- artikelen in content/ ---
function walk(dir) {
  if (!existsSync(dir)) return []
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f)
    return statSync(p).isDirectory() ? walk(p) : p.endsWith('.md') ? [p] : []
  })
}

// Alleen de platte sleutels bovenaan de frontmatter; genoeg voor titel, type, datums en vlaggen.
function frontmatter(text) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---/)
  if (!m) return { fm: {}, body: text }
  const fm = {}
  for (const line of m[1].split(/\r?\n/)) {
    const kv = line.match(/^([A-Za-z]+):\s*(.*)$/)
    if (!kv) continue
    let v = kv[2].trim()
    if (/^'.*'$/.test(v)) v = v.slice(1, -1).replace(/''/g, '\'')
    else if (/^".*"$/.test(v)) v = v.slice(1, -1)
    fm[kv[1]] = v
  }
  fm.productEans = [...m[1].matchAll(/^\s+- ean:\s*'?"?(\d+)/gm)].map(x => x[1])
  return { fm, body: text.slice(m[0].length) }
}

const articles = walk(join(root, 'content')).map((file) => {
  const { fm, body } = frontmatter(readFileSync(file, 'utf8'))
  const eans = [...new Set([...fm.productEans, ...[...body.matchAll(/::bol-card\{[^}]*ean="(\d+)"/g)].map(x => x[1])])]
  const rel = relative(root, file).split('\\').join('/')
  return {
    file: rel,
    path: `/${rel.replace(/^content\//, '').replace(/\.md$/, '')}/`,
    title: fm.title ?? null,
    type: fm.type ?? null,
    cluster: fm.cluster ?? null,
    category: fm.category ?? null,
    example: fm.example === 'true',
    featured: fm.featured === 'true',
    publishedAt: fm.publishedAt ?? null,
    updatedAt: fm.updatedAt ?? null,
    eans: eans.length,
    fakeEans: eans.filter(e => /^0{8}/.test(e)).length,
  }
})

// --- onderwerpen uit de navigatie ---
const nav = readFileSync(join(root, 'app', 'data', 'navigation.ts'), 'utf8')
const navSections = nav.slice(nav.indexOf('sections:'), nav.indexOf('direct:'))
const topics = [...navSections.matchAll(/label: '([^']+)', to: '(\/[a-z0-9-]+\/[a-z0-9-]+\/)'/g)].map(m => ({ label: m[1], path: m[2] }))
const sections = [...navSections.matchAll(/label: '([^']+)',\s*\n\s*to: '(\/[a-z0-9-]+\/)'/g)].map(m => ({ label: m[1], path: m[2] }))

// --- GitHub ---
function gh(path) {
  try {
    return JSON.parse(execFileSync('gh', ['api', path], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }))
  } catch {
    return null
  }
}
const prs = gh(`repos/${REPO_SLUG}/pulls?state=open&per_page=100`)
const issues = gh(`repos/${REPO_SLUG}/issues?state=open&per_page=100`)
const openIssues = (issues ?? []).filter(i => !i.pull_request)
const openPrs = (prs ?? []).map(p => ({
  number: p.number,
  title: p.title,
  url: p.html_url,
  draft: p.draft,
  updatedAt: p.updated_at,
  closes: [...(p.body ?? '').matchAll(/\b(?:close[sd]?|fix(?:e[sd])?|resolve[sd]?)\s+#(\d+)/gi)].map(m => Number(m[1])),
}))

// --- status per pagina: pages.json, of verder als de repo dat laat zien ---
const ORDER = ['idea', 'planned', 'issue-open', 'pr-open', 'merged', 'live']
const briefByPage = new Map()
for (const i of openIssues) {
  const m = i.body?.match(/<!-- planner:page-id=(\S+) -->/)
  if (m) briefByPage.set(m[1], i.number)
}
const realArticle = new Map(articles.filter(a => !a.example).map(a => [a.path, a]))
const statusLag = []
for (const p of pages) {
  const issue = p.issue ?? briefByPage.get(p.id) ?? null
  let derived = p.status
  const bump = (s) => { if (ORDER.indexOf(s) > ORDER.indexOf(derived)) derived = s }
  if (issue) bump('issue-open')
  const pr = issue ? openPrs.find(x => x.closes.includes(issue)) : null
  if (pr) bump('pr-open')
  if (realArticle.has(p.path)) bump('merged')
  p.issue = issue
  p.pr = pr ? pr.number : null
  if (derived !== p.status) statusLag.push({ id: p.id, inData: p.status, inRepo: derived })
  p.dataStatus = p.status
  p.status = derived
}

const data = {
  generatedAt: new Date().toISOString(),
  repo: REPO_SLUG,
  meta,
  clusters,
  pages,
  keywords,
  planning,
  articles,
  navigation: { sections, topics },
  statusLag,
  github: {
    available: prs !== null && issues !== null,
    openPrs,
    openIssues: openIssues.map(i => ({
      number: i.number,
      title: i.title,
      url: i.html_url,
      brief: (i.labels ?? []).some(l => l.name === 'content-brief'),
    })),
  },
}

mkdirSync(out, { recursive: true })
writeFileSync(join(out, 'data.json'), JSON.stringify(data))
console.log(`${join(out, 'data.json')}: ${pages.length} pagina's, ${articles.length} artikelen, ${topics.length} onderwerpen, `
  + `${openPrs.length} open PR's, ${openIssues.length} open issues${data.github.available ? '' : ' (GitHub niet bereikbaar)'}, `
  + `${statusLag.length} pagina's verder dan data/pages.json`)

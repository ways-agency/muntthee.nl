// Maakt data.json: een momentopname van de repo voor het dashboard (dashboard/index.html).
// Geen afhankelijkheden. Gebruik: node dashboard/build-data.mjs [uitvoermap]   (standaard dashboard/out)
//
// Het dashboard haalt dezelfde bestanden live op via de GitHub-koppeling van wie het opent. Deze momentopname
// is het vangnet als dat niet lukt. Dit script verzamelt alleen: data/*.json, app/data/navigation.ts, alle
// Markdown in content/ en de open issues en PR's (via `gh api`; zonder gh blijven die leeg).
// Alle verwerking (frontmatter, onderwerpen, status per pagina) zit in index.html, zodat live en vangnet gelijk rekenen.
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const REPO_SLUG = 'ways-agency/muntthee.nl'
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const out = resolve(process.argv[2] ?? join(root, 'dashboard', 'out'))

function walk(dir) {
  if (!existsSync(dir)) return []
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f)
    return statSync(p).isDirectory() ? walk(p) : p.endsWith('.md') ? [p] : []
  })
}

const files = {}
const add = (path) => { files[path.split('\\').join('/')] = readFileSync(join(root, path), 'utf8') }
for (const name of ['meta', 'clusters', 'pages', 'keywords', 'planning']) add(`data/${name}.json`)
add('app/data/navigation.ts')
for (const file of walk(join(root, 'content'))) add(relative(root, file))

function gh(path) {
  try {
    return JSON.parse(execFileSync('gh', ['api', path], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }))
  } catch {
    return null
  }
}
const pick = (o, keys) => Object.fromEntries(keys.filter(k => k in o).map(k => [k, o[k]]))
const prs = gh(`repos/${REPO_SLUG}/pulls?state=open&per_page=100`)
const issues = gh(`repos/${REPO_SLUG}/issues?state=open&per_page=100`)

const data = {
  generatedAt: new Date().toISOString(),
  files,
  github: {
    available: prs !== null && issues !== null,
    prs: (prs ?? []).map(p => pick(p, ['number', 'title', 'state', 'draft', 'body', 'updated_at'])),
    issues: (issues ?? []).map(i => ({ ...pick(i, ['number', 'title', 'state', 'body']), labels: (i.labels ?? []).map(l => l.name), pull_request: !!i.pull_request })),
  },
}

mkdirSync(out, { recursive: true })
writeFileSync(join(out, 'data.json'), JSON.stringify(data))
const md = Object.keys(files).filter(f => f.startsWith('content/')).length
console.log(`${join(out, 'data.json')}: ${Object.keys(files).length} bestanden (${md} artikelen), `
  + `${data.github.prs.length} open PR's, ${data.github.issues.filter(i => !i.pull_request).length} open issues`
  + `${data.github.available ? '' : ' (GitHub niet bereikbaar)'}`)

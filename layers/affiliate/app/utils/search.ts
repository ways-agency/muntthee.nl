import type { ArticleType } from '../types/navigation'

// Zoeken in de browser, op de index die bij de build wordt gemaakt (server/routes/search-index.json.ts).
// Eenvoudig met opzet: alle zoekwoorden moeten in het artikel staan; titel telt zwaarder dan tekst.

export interface SearchIndex {
  pages: { path: string, title: string, description: string, type: ArticleType }[]
  sections: { id: string, title: string, titles: string[], content: string }[]
}

export interface SearchResult {
  path: string
  title: string
  type: ArticleType
  snippet: { pre: string, hit: string, post: string }
}

function normalize(value: string): string {
  return value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036F]/g, '')
}

function count(haystack: string, needle: string): number {
  let n = 0
  let i = haystack.indexOf(needle)
  while (i !== -1) {
    n++
    i = haystack.indexOf(needle, i + needle.length)
  }
  return n
}

/**
 * Zelfde als normalize, maar teken voor teken, zodat de posities gelijk blijven aan die in de
 * oorspronkelijke tekst (nodig om het stukje tekst eruit te knippen). "ë" wordt "e", enzovoort.
 */
function fold(value: string): string {
  return Array.from(value, (c) => {
    const n = normalize(c)
    return n.length === c.length ? n : c
  }).join('')
}

/** Stuk tekst rond het eerste zoekwoord, met het woord apart voor de markering. */
function snippet(text: string, terms: string[]): SearchResult['snippet'] {
  const lower = fold(text)
  for (const term of terms) {
    const i = lower.indexOf(term)
    if (i === -1) continue
    const start = Math.max(0, lower.lastIndexOf(' ', Math.max(0, i - 90)) + 1)
    const endSpace = lower.indexOf(' ', i + term.length + 90)
    const end = endSpace === -1 ? text.length : endSpace
    return {
      pre: (start > 0 ? '… ' : '') + text.slice(start, i),
      hit: text.slice(i, i + term.length),
      post: text.slice(i + term.length, end) + (end < text.length ? ' …' : ''),
    }
  }
  const short = text.length > 180 ? `${text.slice(0, text.lastIndexOf(' ', 180))} …` : text
  return { pre: short, hit: '', post: '' }
}

export function searchArticles(index: SearchIndex, query: string): SearchResult[] {
  const terms = normalize(query).split(/\s+/).filter(t => t.length > 1)
  if (!terms.length) return []

  const results: (SearchResult & { score: number })[] = []
  for (const page of index.pages) {
    const sections = index.sections.filter(s => s.id === page.path || s.id.startsWith(`${page.path}#`))
    const title = normalize(page.title)
    const description = normalize(page.description)
    const texts = sections.map(s => normalize(`${s.title} ${s.content}`))
    const all = [title, description, ...texts].join(' ')
    if (!terms.every(t => all.includes(t))) continue

    let score = 0
    for (const t of terms) score += count(title, t) * 10 + count(description, t) * 3 + count(texts.join(' '), t)

    // Beste sectie voor het stukje tekst: de meeste treffers in titel en tekst.
    let best = -1
    let bestHits = 0
    texts.forEach((text, i) => {
      const hits = terms.reduce((n, t) => n + count(text, t), 0)
      if (hits > bestHits) {
        best = i
        bestHits = hits
      }
    })
    const source = best >= 0 && sections[best]!.content ? sections[best]!.content : page.description

    results.push({
      path: page.path,
      title: page.title,
      type: page.type,
      snippet: snippet(source, terms),
      score,
    })
  }
  return results.sort((a, b) => b.score - a.score).map(({ score: _score, ...r }) => r)
}

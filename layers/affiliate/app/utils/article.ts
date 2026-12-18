import type { ArticleSummary, TocItem } from '../types/article'
import type { NavLink, SiteNavigation } from '../types/navigation'

/** Alles wat per paginatype verschilt in de weergave: badge, kleur van de kaart en het korte teken erop. */
export const articleTypeConfig = {
  'best-of': { label: 'Beste lijst', plural: 'Beste lijsten', variant: 'beste', cover: 'bg-badge-beste text-badge-beste-foreground' },
  'comparison': { label: 'Vergelijking', plural: 'Vergelijkingen', variant: 'vergelijking', cover: 'bg-badge-vergelijking text-badge-vergelijking-foreground' },
  'buyers-guide': { label: 'Koopgids', plural: 'Koopgidsen', variant: 'koopgids', cover: 'bg-badge-koopgids text-badge-koopgids-foreground' },
  'explainer': { label: 'Uitleg', plural: 'Uitleg', variant: 'uitleg', cover: 'bg-badge-uitleg text-badge-uitleg-foreground' },
} as const

/** Het grote teken op de kaart: "Top 3" bij een beste lijst (aantal producten), "A of B" bij een vergelijking. */
export function articleGlyph(article: Pick<ArticleSummary, 'type' | 'products'>): string {
  const count = article.products?.length ?? 0
  switch (article.type) {
    case 'best-of': return count ? `Top ${count}` : 'Top'
    case 'comparison': return count === 3 ? 'A, B of C' : 'A of B'
    case 'buyers-guide': return 'Gids'
    default: return 'Uitleg'
  }
}

/** Interne links eindigen op een slash, net als de rest van de site (Nuxt Content geeft paden zonder). */
export function articleLink(path: string): string {
  return path.endsWith('/') ? path : `${path}/`
}

/** Hoort een artikel bij deze rubriek of dit onderwerp? Via de map (pad) of via `category` in de frontmatter. */
export function inCategory(article: Pick<ArticleSummary, 'path' | 'category'>, to: string, exact = false): boolean {
  const category = article.category ? articleLink(article.category) : undefined
  if (exact) return category === to
  return articleLink(article.path).startsWith(to) || (category?.startsWith(to) ?? false)
}

/** Nieuwste eerst, op datum van laatste bijwerking. */
export function byUpdated(a: Pick<ArticleSummary, 'updatedAt'>, b: Pick<ArticleSummary, 'updatedAt'>): number {
  return b.updatedAt.localeCompare(a.updatedAt)
}

/**
 * De bovenliggende pagina van een pad, voor het kruimelpad en de zoekresultaten:
 * de langste link uit de navigatie (rubriek, onderwerp of directe link) waar het pad onder valt.
 */
export function parentLink(path: string, navigation: SiteNavigation): NavLink | undefined {
  const link = articleLink(path)
  const candidates: NavLink[] = [
    ...navigation.sections,
    ...navigation.sections.flatMap(s => s.topics),
    ...navigation.direct,
  ]
  return candidates
    .filter(c => link.startsWith(c.to) && link !== c.to)
    .sort((a, b) => b.to.length - a.to.length)[0]
}


/** Vaste blokken (MDC-componenten) die een eigen kop hebben en dus in de inhoudsopgave horen. */
export const tocBlocks: Record<string, { id: string, text: string }> = {
  'how-we-assess': { id: 'zo-beoordelen-we', text: 'Zo beoordelen we' },
  'health-note': { id: 'over-gezondheid', text: 'Over gezondheid' },
}

function nodeText(node: unknown): string {
  if (typeof node === 'string') return node
  if (!Array.isArray(node)) return ''
  return node.slice(2).map(nodeText).join('')
}

/**
 * Inhoudsopgave uit de tekst van een artikel (minimark-vorm van Nuxt Content): alle h2's en de vaste
 * blokken met een eigen kop, in de volgorde waarin ze op de pagina staan.
 */
export function tocFromBody(body: { value?: unknown } | undefined): TocItem[] {
  const nodes = Array.isArray(body?.value) ? body.value as unknown[] : []
  const items: TocItem[] = []
  for (const node of nodes) {
    if (!Array.isArray(node) || typeof node[0] !== 'string') continue
    const [tag, props] = node as [string, Record<string, unknown>]
    if (tag === 'h2' && typeof props?.id === 'string') items.push({ id: props.id, text: nodeText(node).trim() })
    else if (tocBlocks[tag]) items.push(tocBlocks[tag])
  }
  return items
}

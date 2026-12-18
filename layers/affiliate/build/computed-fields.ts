// Berekende velden van een artikel, uit de tekst zelf (hook content:file:afterParse).
// Alleen afgeleide waarden: datums blijven in de frontmatter, want die moeten stabiel zijn in git.
// Werkt op de minimark-vorm van Nuxt Content (['tag', {props}, ...kinderen]) en op hast-objecten.

const WORDS_PER_MINUTE = 200

// MDC-componenten die naar een interne pagina wijzen, met de naam van het attribuut.
const LINK_COMPONENTS: Record<string, string> = {
  'related-link': 'to',
}

export interface ComputedFields {
  wordCount: number
  readingTime: number
  /** EAN's uit alle `::bol-card`-blokken, in volgorde van voorkomen, zonder dubbelen. */
  bolEans: string[]
  /** Interne links (pad met slash, zonder #anker), in volgorde van voorkomen, zonder dubbelen. */
  internalLinks: string[]
}

type Props = Record<string, unknown>

function isMinimarkElement(node: unknown[]): node is [string, Props, ...unknown[]] {
  return typeof node[0] === 'string' && typeof node[1] === 'object' && node[1] !== null && !Array.isArray(node[1])
}

function walk(node: unknown, visit: { text: (s: string) => void, element: (tag: string, props: Props) => void }): void {
  if (typeof node === 'string') {
    visit.text(node)
    return
  }
  if (Array.isArray(node)) {
    if (isMinimarkElement(node)) {
      visit.element(node[0], node[1])
      for (const child of node.slice(2)) walk(child, visit)
    }
    else {
      for (const child of node) walk(child, visit)
    }
    return
  }
  if (node && typeof node === 'object') {
    const n = node as { type?: string, tag?: string, props?: Props, value?: unknown, children?: unknown }
    if (n.type === 'element' && n.tag) visit.element(n.tag, n.props ?? {})
    if (n.type === 'text' && typeof n.value === 'string') visit.text(n.value)
    else if (n.value !== undefined) walk(n.value, visit)
    if (n.children !== undefined) walk(n.children, visit)
  }
}

/** Een intern pad (begint met één slash) zonder #anker of ?query; anders undefined. */
function internalPath(href: unknown): string | undefined {
  if (typeof href !== 'string' || !href.startsWith('/') || href.startsWith('//')) return undefined
  return href.split(/[#?]/)[0] || undefined
}

export function computeFields(body: unknown): ComputedFields {
  const text: string[] = []
  const eans = new Set<string>()
  const links = new Set<string>()

  walk(body, {
    text: s => text.push(s),
    element(tag, props) {
      if (tag === 'bol-card' && props.ean !== undefined) eans.add(String(props.ean).trim())
      const linkProp = tag === 'a' ? 'href' : LINK_COMPONENTS[tag]
      const path = linkProp ? internalPath(props[linkProp]) : undefined
      if (path) links.add(path)
    },
  })

  const wordCount = text.join(' ').split(/\s+/).filter(Boolean).length
  return {
    wordCount,
    readingTime: Math.max(1, Math.round(wordCount / WORDS_PER_MINUTE)),
    bolEans: [...eans],
    internalLinks: [...links],
  }
}

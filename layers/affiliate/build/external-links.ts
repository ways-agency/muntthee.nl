// Rehype-plugin voor links in artikelen: elke externe link (http of https) krijgt
// rel="nofollow noopener". Bronnen noemen we eerlijk, maar we geven er geen linkwaarde aan.
// Interne links (beginnen met /) en ankers blijven ongemoeid. Affiliate-links lopen via
// de componenten, die zetten zelf rel="sponsored nofollow".

interface HastNode {
  type: string
  tagName?: string
  properties?: Record<string, unknown>
  children?: HastNode[]
}

function visit(node: HastNode): void {
  if (node.type === 'element' && node.tagName === 'a') {
    const href = node.properties?.href
    if (typeof href === 'string' && /^https?:\/\//i.test(href)) {
      const current = node.properties!.rel
      const rel = new Set(Array.isArray(current) ? current.map(String) : typeof current === 'string' ? current.split(/\s+/) : [])
      rel.add('nofollow')
      rel.add('noopener')
      node.properties!.rel = [...rel].filter(Boolean)
    }
  }
  for (const child of node.children ?? []) visit(child)
}

export default function externalLinks() {
  return (tree: HastNode) => visit(tree)
}

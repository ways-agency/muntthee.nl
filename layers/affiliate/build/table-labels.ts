// Rehype-plugin voor tabellen in artikelen:
// - de eerste cel van elke rij in tbody wordt een rijkop (<th scope="row">);
// - elke gewone cel krijgt data-label met de kolomkop, zodat de tabel op mobiel
//   als kaartjes per rij kan stapelen (zie .article-prose in affiliate.css).

interface HastNode {
  type: string
  tagName?: string
  properties?: Record<string, unknown>
  children?: HastNode[]
  value?: string
}

function text(node: HastNode): string {
  if (node.type === 'text') return node.value ?? ''
  return (node.children ?? []).map(text).join('').trim()
}

function elements(node: HastNode | undefined, tag: string): HastNode[] {
  return (node?.children ?? []).filter(c => c.type === 'element' && c.tagName === tag)
}

function visitTables(node: HastNode): void {
  if (node.type === 'element' && node.tagName === 'table') {
    const thead = elements(node, 'thead')[0]
    const headers = elements(elements(thead, 'tr')[0], 'th').map(text)
    for (const tbody of elements(node, 'tbody')) {
      for (const row of elements(tbody, 'tr')) {
        const cells = (row.children ?? []).filter(c => c.type === 'element' && (c.tagName === 'td' || c.tagName === 'th'))
        cells.forEach((cell, i) => {
          cell.properties ??= {}
          if (i === 0) {
            cell.tagName = 'th'
            cell.properties.scope = 'row'
          }
          else if (headers[i]) {
            cell.properties['data-label'] = headers[i]
          }
        })
      }
    }
    return
  }
  for (const child of node.children ?? []) visitTables(child)
}

export default function tableLabels() {
  return (tree: HastNode) => visitTables(tree)
}

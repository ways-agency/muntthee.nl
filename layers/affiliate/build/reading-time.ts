// Leestijd uit de tekst van een artikel, berekend bij de build (hook content:file:afterParse).
// Werkt op de minimark-vorm van Nuxt Content (['tag', {props}, ...kinderen]) en op hast-objecten.

const WORDS_PER_MINUTE = 200

function collectText(node: unknown, out: string[]): void {
  if (typeof node === 'string') {
    out.push(node)
    return
  }
  if (Array.isArray(node)) {
    // Een minimark-knoop begint met de tagnaam en de props; daarna komen de kinderen.
    const isElement = typeof node[0] === 'string' && typeof node[1] === 'object' && node[1] !== null && !Array.isArray(node[1])
    for (const child of isElement ? node.slice(2) : node) collectText(child, out)
    return
  }
  if (node && typeof node === 'object') {
    const n = node as { type?: string, value?: unknown, children?: unknown }
    if (n.type === 'text' && typeof n.value === 'string') out.push(n.value)
    else if (n.value !== undefined) collectText(n.value, out)
    if (n.children !== undefined) collectText(n.children, out)
  }
}

export function readingTime(body: unknown): number {
  const text: string[] = []
  collectText(body, text)
  const words = text.join(' ').split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE))
}

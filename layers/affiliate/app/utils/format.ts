const eur = new Intl.NumberFormat('nl-NL', { style: 'currency', currency: 'EUR' })
const dateFmt = new Intl.DateTimeFormat('nl-NL', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Amsterdam' })

export function formatPrice(value?: number): string {
  return value === undefined ? '€ [prijs]' : eur.format(value).replace(/\s/g, ' ')
}

export function formatDate(iso?: string): string {
  if (!iso) return '[datum]'
  const d = new Date(iso)
  return Number.isNaN(d.getTime()) ? '[datum]' : dateFmt.format(d)
}

/**
 * Geldige EAN-13: 13 cijfers met kloppend controlegetal.
 * De checker en het component gebruiken dezelfde regel.
 */
export function isValidEan(ean: string): boolean {
  if (!/^\d{13}$/.test(ean)) return false
  const digits = ean.split('').map(Number)
  const sum = digits.slice(0, 12).reduce((acc, d, i) => acc + d * (i % 2 === 0 ? 1 : 3), 0)
  return (10 - (sum % 10)) % 10 === digits[12]
}

/**
 * Affiliatelink naar bol.com. Zonder subsitecode (dev) krijg je een gewone bol-link zonder tracking.
 * Let op: het exacte formaat van de partnerlink moet nog tegen het partnerdashboard gecontroleerd worden.
 */
export function bolAffiliateUrl(opts: { ean: string, siteCode?: string, productUrl?: string, name?: string }): string {
  const target = opts.productUrl ?? `https://www.bol.com/nl/nl/s/?searchtext=${opts.ean}`
  if (!opts.siteCode) return target
  const params = new URLSearchParams({ p: '1', s: opts.siteCode, t: 'url', f: 'TXL', url: target })
  if (opts.name) params.set('name', opts.name)
  return `https://partnerprogramma.bol.com/click/click?${params.toString()}`
}

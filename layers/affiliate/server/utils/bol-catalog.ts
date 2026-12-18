import type { BolProduct } from '../../app/types/product'

/**
 * Client voor de bol Marketing Catalog API (v1). Geen Nuxt-afhankelijkheden, zodat de server-route
 * en scripts/bol-lookup.mjs dezelfde code gebruiken.
 *
 * Docs: https://api.bol.com/marketing/docs/catalog-api/index.html
 * Token: POST https://login.bol.com/token?grant_type=client_credentials (Basic auth, geldig ~5 minuten).
 * Er wordt niets opgeslagen: alles leeft alleen in het geheugen van het draaiende proces (build of script).
 */

const TOKEN_URL = 'https://login.bol.com/token?grant_type=client_credentials'
const BASE_URL = 'https://api.bol.com/marketing/catalog/v1'
const MAX_PARALLEL = 2
const MAX_TRIES = 4

export interface BolClientOptions {
  clientId: string
  clientSecret: string
  /** Alleen voor tests. */
  fetch?: typeof fetch
  country?: 'NL' | 'BE'
}

interface ApiProduct {
  ean?: string
  title?: string
  url?: string
  image?: { url?: string }
  offer?: { price?: number | string }
}

export interface BolSearchHit {
  ean: string
  title?: string
  url?: string
  price?: number
}

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

export function createBolClient(options: BolClientOptions) {
  const doFetch = options.fetch ?? fetch
  const country = options.country ?? 'NL'
  const cache = new Map<string, Promise<BolProduct>>()
  let token: { value: string, expiresAt: number } | undefined
  let tokenRequest: Promise<string> | undefined
  let running = 0
  const waiting: Array<() => void> = []

  async function getToken(force = false): Promise<string> {
    if (!force && token && token.expiresAt > Date.now() + 30_000) return token.value
    // Eén tokenaanvraag tegelijk: bol waarschuwt voor een IP-ban bij een token per aanroep.
    tokenRequest ??= (async () => {
      const basic = Buffer.from(`${options.clientId}:${options.clientSecret}`).toString('base64')
      const res = await doFetch(TOKEN_URL, {
        method: 'POST',
        headers: { 'Authorization': `Basic ${basic}`, 'Accept': 'application/json', 'Content-Length': '0' },
      })
      if (!res.ok) throw new Error(`bol-token: HTTP ${res.status}. Controleer NUXT_BOL_CLIENT_ID en NUXT_BOL_CLIENT_SECRET.`)
      const body = await res.json() as { access_token: string, expires_in?: number }
      token = { value: body.access_token, expiresAt: Date.now() + (body.expires_in ?? 299) * 1000 }
      return token.value
    })().finally(() => { tokenRequest = undefined })
    return tokenRequest
  }

  async function slot<T>(task: () => Promise<T>): Promise<T> {
    if (running >= MAX_PARALLEL) await new Promise<void>(resolve => waiting.push(resolve))
    running++
    try {
      return await task()
    }
    finally {
      running--
      waiting.shift()?.()
    }
  }

  /** GET met token, herhaling bij 429/5xx en één keer opnieuw inloggen bij 401. Geeft null bij 404. */
  async function get<T>(path: string): Promise<T | null> {
    return slot(async () => {
      let refreshed = false
      for (let attempt = 1; attempt <= MAX_TRIES; attempt++) {
        const res = await doFetch(`${BASE_URL}${path}`, {
          headers: {
            'Authorization': `Bearer ${await getToken()}`,
            'Accept': 'application/json',
            'Accept-Language': 'nl',
          },
        })
        if (res.ok) return await res.json() as T
        if (res.status === 404) return null
        if (res.status === 401 && !refreshed) {
          refreshed = true
          await getToken(true)
          continue
        }
        if ((res.status === 429 || res.status >= 500) && attempt < MAX_TRIES) {
          const retryAfter = Number(res.headers.get('retry-after'))
          await sleep((Number.isFinite(retryAfter) && retryAfter > 0 ? retryAfter : attempt * 2) * 1000)
          continue
        }
        throw new Error(`bol Catalog API ${path}: HTTP ${res.status}`)
      }
      throw new Error(`bol Catalog API ${path}: te veel pogingen`)
    })
  }

  function toProduct(ean: string, api: ApiProduct): BolProduct {
    const price = api.offer?.price === undefined ? undefined : Number(api.offer.price)
    return {
      ean,
      name: api.title,
      image: api.image?.url,
      url: api.url,
      price: Number.isFinite(price) ? price : undefined,
      // Geen aanbod bij bol = niet te bestellen.
      inStock: price !== undefined && Number.isFinite(price),
      fetchedAt: new Date().toISOString(),
    }
  }

  /**
   * Productdata voor één EAN (naam, foto, prijs, voorraad). Dezelfde EAN wordt per proces maar één keer opgehaald.
   * Onbekende EAN (404): waarschuwing en een kaart met placeholders. Andere fouten gooien een error,
   * zodat de build faalt en de vorige versie van de site blijft staan in plaats van verkeerde prijzen te tonen.
   */
  function getProduct(ean: string): Promise<BolProduct> {
    let hit = cache.get(ean)
    if (!hit) {
      hit = (async () => {
        const api = await get<ApiProduct>(`/products/${ean}?country-code=${country}&include-image=true&include-offer=true`)
        if (!api) {
          console.warn(`[bol] EAN ${ean}: niet gevonden bij bol (404). De kaart toont placeholders.`)
          return { ean }
        }
        return toProduct(ean, api)
      })()
      cache.set(ean, hit)
    }
    return hit
  }

  /** Zoeken op trefwoord: bron voor kandidaat-EAN's (planner). */
  async function search(term: string, pageSize = 10): Promise<BolSearchHit[]> {
    const params = new URLSearchParams({ 'search-term': term, 'country-code': country, 'page-size': String(pageSize), 'include-offer': 'true' })
    const body = await get<{ results?: ApiProduct[] }>(`/products/search?${params}`)
    return (body?.results ?? []).flatMap((r) => {
      if (!r.ean) return []
      const price = r.offer?.price === undefined ? undefined : Number(r.offer.price)
      return [{ ean: r.ean, title: r.title, url: r.url, price: Number.isFinite(price) ? price : undefined }]
    })
  }

  return { getProduct, search }
}

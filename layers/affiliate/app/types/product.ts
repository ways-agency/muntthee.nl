// Productdata van bol.com, een momentopname die bij de build wordt opgehaald.
// Alles is optioneel: ontbrekende waarden worden in de kaart een placeholder in blokhaken.
export interface BolProduct {
  ean: string
  name?: string
  /** URL van de foto op bol.com. */
  image?: string
  specs?: string[]
  /** Prijs in euro, incl. btw. */
  price?: number
  inStock?: boolean
  /** ISO-datum van de momentopname. */
  fetchedAt?: string
  /** Productpagina op bol.com (zonder partnerlink). */
  url?: string
}

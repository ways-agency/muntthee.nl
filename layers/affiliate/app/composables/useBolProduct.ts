import type { BolProduct } from '../types/product'

/**
 * Productdata voor een EAN. Voorlopig geeft dit alleen de EAN terug, zodat de kaart placeholders toont.
 * Volgende stap (AGENTS.md, punt 2): data bij de build ophalen uit de bol Catalog API en cachen,
 * nadat de API-voorwaarden (art. 3.7, opslaan van data) zijn nagelopen.
 */
export function useBolProduct(ean: string): BolProduct {
  return { ean }
}

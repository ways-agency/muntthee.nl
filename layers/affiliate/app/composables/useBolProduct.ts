import type { BolProduct } from '../types/product'

/**
 * Productdata voor een EAN uit de bol Catalog API (route server/api/bol/[ean].get.ts).
 * Wordt bij de build opgehaald en komt in de payload van de pagina; de browser vraagt niets aan bol.
 * Zonder bol-gegevens of bij een onbekende EAN bevat het alleen de EAN en toont de kaart placeholders.
 */
export async function useBolProduct(ean: string): Promise<BolProduct> {
  const { data } = await useAsyncData(`bol-${ean}`, () => $fetch<BolProduct>(`/api/bol/${ean}`))
  return data.value ?? { ean }
}

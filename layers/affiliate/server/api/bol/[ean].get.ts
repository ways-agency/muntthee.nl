import { isValidEan } from '../../../app/utils/bol'
import { createBolClient } from '../../utils/bol-catalog'

/**
 * Productdata voor één EAN, alleen bedoeld voor de build (prerender). Zonder bol-gegevens
 * (dev, previews zonder secrets) geeft dit alleen de EAN terug, zodat de kaart placeholders toont.
 */
let client: ReturnType<typeof createBolClient> | undefined

export default defineEventHandler(async (event) => {
  const ean = getRouterParam(event, 'ean') ?? ''
  if (!isValidEan(ean)) throw createError({ statusCode: 400, statusMessage: 'Ongeldige EAN' })

  const { bolClientId, bolClientSecret } = useRuntimeConfig(event)
  if (!bolClientId || !bolClientSecret) return { ean }

  client ??= createBolClient({ clientId: bolClientId, clientSecret: bolClientSecret })
  return client.getProduct(ean)
})

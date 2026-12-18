#!/usr/bin/env node
// Zoekt producten op bij de bol Catalog API: controle van EAN's en bron van kandidaat-EAN's voor de planner.
//
//   node --env-file=.env scripts/bol-lookup.mjs 8712345678906 8712345678913   # productdata per EAN
//   node --env-file=.env scripts/bol-lookup.mjs --search "dubbelwandig theeglas"  # kandidaten, met EAN
//
// Leest NUXT_BOL_CLIENT_ID en NUXT_BOL_CLIENT_SECRET uit de omgeving. Schrijft niets weg.
import { createBolClient } from '../layers/affiliate/server/utils/bol-catalog.ts'

const clientId = process.env.NUXT_BOL_CLIENT_ID
const clientSecret = process.env.NUXT_BOL_CLIENT_SECRET
if (!clientId || !clientSecret) {
  console.error('NUXT_BOL_CLIENT_ID en NUXT_BOL_CLIENT_SECRET ontbreken (zie .env.example).')
  process.exit(1)
}

const args = process.argv.slice(2)
if (!args.length) {
  console.error('Gebruik: bol-lookup.mjs <ean...> of bol-lookup.mjs --search "<trefwoord>"')
  process.exit(1)
}

const client = createBolClient({ clientId, clientSecret })

if (args[0] === '--search') {
  const hits = await client.search(args.slice(1).join(' '))
  for (const h of hits) console.log(`${h.ean}\t${h.price ?? '-'}\t${h.title ?? ''}`)
  if (!hits.length) console.log('Geen resultaten.')
}
else {
  for (const ean of args) {
    const p = await client.getProduct(ean)
    console.log(JSON.stringify(p))
  }
}

import { queryCollection, queryCollectionSearchSections } from '@nuxt/content/server'

// Zoekindex voor de zoekpagina: alle secties (per kop) van alle artikelen, plus titel, beschrijving en type.
// Wordt bij de build als statisch bestand gemaakt (zie nitro.prerender in de layer), dus geen server nodig.
export default defineEventHandler(async (event) => {
  const sections = await queryCollectionSearchSections(event, 'articles')
  const pages = await queryCollection(event, 'articles')
    .select('path', 'title', 'description', 'type')
    .all()
  return { pages, sections }
})

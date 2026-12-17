import { defineCollection, defineContentConfig } from '@nuxt/content'
import { articleSchema } from './layers/affiliate/content-schema'

// Eén collectie voor alle artikelen. Het paginatype zit in de frontmatter (`type`),
// de URL-structuur in de mappen: content/muntthee, accessoires, beste, vergelijk.
export default defineContentConfig({
  collections: {
    articles: defineCollection({
      type: 'page',
      source: '**/*.md',
      schema: articleSchema,
    }),
  },
})

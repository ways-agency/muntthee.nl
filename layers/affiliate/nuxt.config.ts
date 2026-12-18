import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import { computeFields } from './build/computed-fields'
import tableLabels from './build/table-labels'
import externalLinks from './build/external-links'

// Generiek deel voor affiliate-sites. Geen muntthee-specifieke waarden hierin:
// die horen in de nuxt.config.ts en app/assets/css/site.css van de site zelf.
export default defineNuxtConfig({
  modules: ['@nuxt/content', '@nuxtjs/robots', '@nuxtjs/sitemap', 'shadcn-nuxt'],

  css: [fileURLToPath(new URL('./app/assets/css/affiliate.css', import.meta.url))],

  vite: {
    plugins: [tailwindcss()],
  },

  shadcn: {
    prefix: '',
    componentDir: fileURLToPath(new URL('./app/components/ui', import.meta.url)),
  },

  content: {
    build: {
      markdown: {
        // Alleen h2 en h3 in de inhoudsopgave; tabellen krijgen rijkoppen en labels voor mobiel;
        // externe links krijgen rel="nofollow noopener".
        toc: { depth: 3, searchDepth: 3 },
        rehypePlugins: {
          'table-labels': { instance: tableLabels },
          'external-links': { instance: externalLinks },
        },
      },
    },
  },

  hooks: {
    // Berekende velden uit de tekst: leestijd, aantal woorden, EAN's en interne links.
    // Alleen afgeleide waarden; datums horen in de frontmatter (zie AGENTS.md).
    'content:file:afterParse'(ctx) {
      if (ctx.collection.name !== 'articles') return
      Object.assign(ctx.content, computeFields(ctx.content.body))
    },
  },

  // De zoekpagina leest een vaste index, die bij de build wordt gemaakt (server/routes/search-index.json.ts).
  nitro: {
    prerender: {
      routes: ['/search-index.json'],
    },
  },

  // Secrets komen uit .env (zie .env.example), nooit in de repo.
  // Env-namen: NUXT_BOL_CLIENT_ID, NUXT_BOL_CLIENT_SECRET en NUXT_PUBLIC_BOL_SITE_CODE.
  // De subsitecode is niet geheim (staat in elke affiliatelink) en dus public.
  runtimeConfig: {
    bolClientId: '',
    bolClientSecret: '',
    public: {
      bolSiteCode: '',
    },
  },
})

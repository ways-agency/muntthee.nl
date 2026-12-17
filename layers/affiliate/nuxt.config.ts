import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'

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

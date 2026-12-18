// Site-specifiek: alles wat alleen voor muntthee.nl geldt.
// Het generieke deel (modules, thema-mapping, schema, componenten) staat in layers/affiliate/.
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  // Lettertypes zelf gehost via npm (geen CDN, geen netwerk bij de build).
  css: [
    '@fontsource-variable/fraunces',
    '@fontsource-variable/figtree',
    '~/assets/css/site.css',
  ],

  // Testpagina voor componenten: niet in de sitemap.
  sitemap: { exclude: ['/componenten'] },

  // Niet live: niet laten indexeren tot we dat bewust aanzetten.
  site: {
    name: 'Muntthee.nl',
    url: 'https://muntthee.nl',
    indexable: false,
    // Alle interne links eindigen op een slash (ook in de sitemap).
    trailingSlash: true,
  },
})

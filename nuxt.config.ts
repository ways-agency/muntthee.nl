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

  // Pagina's waar het menu al naar linkt maar die nog niet bestaan. Haal een regel weg zodra de
  // pagina er is: dan faalt de build weer op een kapotte link naar dat deel van de site.
  nitro: {
    prerender: {
      ignore: ['/muntthee', '/accessoires', '/beste', '/vergelijk', '/hoe-wij-werken', '/affiliate'],
    },
  },

  // Niet live: niet laten indexeren tot we dat bewust aanzetten.
  site: {
    name: 'Muntthee.nl',
    url: 'https://muntthee.nl',
    indexable: false,
  },
})

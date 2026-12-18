import type { FooterColumn, NavFeatured, SiteFooterData, SiteNavigation } from '#layers/affiliate/app/types/navigation'

// Navigatie van muntthee.nl. Onderwerpen in het menu zijn categorieën, geen losse artikelen,
// zodat het menu vanaf dag één vol is. Pagina's onder een onderwerp (`articles`) en het uitgelichte
// artikel vult de layout aan uit de content (frontmatter `category` en `featured`); het mobiele menu
// toont dan automatisch een derde niveau.
export const navigation: SiteNavigation = {
  megaMenuLabel: 'Ontdek',
  directLabel: 'Kiezen en vergelijken',
  sections: [
    {
      label: 'Muntthee',
      to: '/muntthee/',
      description: 'Soorten, zetten, bewaren, recepten',
      allLabel: 'Alles over muntthee',
      topics: [
        { label: 'Soorten munt', to: '/muntthee/soorten-munt/' },
        { label: 'Verse munt zetten', to: '/muntthee/verse-munt-zetten/' },
        { label: 'Bewaren en drogen', to: '/muntthee/bewaren-en-drogen/' },
        { label: 'Recepten', to: '/muntthee/recepten/' },
        { label: 'Gezondheid en bronnen', to: '/muntthee/gezondheid-en-bronnen/' },
      ],
    },
    {
      label: 'Accessoires',
      to: '/accessoires/',
      description: 'Potten, glazen, infusers, planten',
      allLabel: 'Alle accessoires',
      topics: [
        { label: 'Theepotten', to: '/accessoires/theepotten/', allLabel: 'Alle theepotten' },
        { label: 'Theeglazen', to: '/accessoires/theeglazen/', allLabel: 'Alle theeglazen' },
        { label: 'Infusers en zeefjes', to: '/accessoires/infusers-en-zeefjes/', allLabel: 'Alle infusers en zeefjes' },
        { label: 'Planten en kweken', to: '/accessoires/planten-en-kweken/', allLabel: 'Alles over planten en kweken' },
      ],
    },
    {
      label: 'Kruidenthee',
      to: '/kruidenthee/',
      description: 'Soorten, per kruid, kopen en zetten',
      allLabel: 'Alles over kruidenthee',
      topics: [
        { label: 'Soorten en verschillen', to: '/kruidenthee/soorten-en-verschillen/' },
        { label: 'Per kruid', to: '/kruidenthee/per-kruid/' },
        { label: 'Kopen en zetten', to: '/kruidenthee/kopen-en-zetten/' },
      ],
    },
  ],
  direct: [
    { label: 'Beste lijsten', to: '/beste/', description: 'Een kort antwoord, daarna waarom.' },
    { label: 'Vergelijken', to: '/vergelijk/', description: 'Twee opties naast elkaar.' },
    { label: 'Koopgidsen', to: '/koopgidsen/', description: 'Waar je op let voordat je koopt.' },
  ],
  search: { label: 'Zoeken', to: '/zoeken/' },
  megaMenuFooter: {
    question: 'Nieuw hier?',
    linkLabel: 'Lees hoe we kiezen',
    to: '/over-ons/#hoe-we-kiezen',
    note: 'Op basis van onderzoek, geen eigen proeven.',
  },
}

export const notice = {
  text: 'Wij verdienen een kleine commissie als je via onze links bij bol koopt. Dat kost jou niets.',
  linkLabel: 'Hoe we verdienen',
  to: '/over-ons/#geld-verdienen',
}

const columns: FooterColumn[] = [
  {
    title: 'Ontdek',
    links: [
      { label: 'Muntthee', to: '/muntthee/' },
      { label: 'Kruidenthee', to: '/kruidenthee/' },
      { label: 'Accessoires', to: '/accessoires/' },
      { label: 'Beste lijsten', to: '/beste/' },
      { label: 'Vergelijkingen', to: '/vergelijk/' },
      { label: 'Koopgidsen', to: '/koopgidsen/' },
    ],
  },
  {
    title: 'Over de site',
    links: [
      { label: 'Over ons', to: '/over-ons/' },
      { label: 'Hoe we verdienen', to: '/over-ons/#geld-verdienen' },
      { label: 'Zoeken', to: '/zoeken/' },
      { label: 'Gezondheid en bronnen', to: '/muntthee/gezondheid-en-bronnen/' },
    ],
  },
]

export const footer: SiteFooterData = {
  description: 'Een onafhankelijke gids over muntthee en alles eromheen. Geschreven voor de lezer, met open kaarten over hoe we geld verdienen.',
  columns,
  legalLeft: '© 2026 muntthee.nl. Prijzen en voorraad komen van bol.com en kunnen wijzigen.',
  legalRight: 'Geen medisch advies. Bij klachten: vraag je huisarts.',
}

// Uitgelicht in het megamenu als geen artikel `featured: true` heeft.
export const featuredFallback: NavFeatured = {
  label: 'Over ons',
  to: '/over-ons/',
  title: 'Hoe wij kiezen',
  description: 'Op basis van onderzoek, met open kaarten over hoe we verdienen.',
  mark: 'Wij',
  type: 'explainer',
}

import type { FooterColumn, SiteFooterData, SiteNavigation } from '#layers/affiliate/app/types/navigation'

// Navigatie van muntthee.nl. Onderwerpen in het menu zijn categorieën, geen losse artikelen,
// zodat het menu vanaf dag één vol is. Pagina's onder een onderwerp (`articles`) komen
// erbij zodra er artikelen zijn; het mobiele menu toont dan automatisch een derde niveau.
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
  ],
  direct: [
    { label: 'Beste lijsten', to: '/beste/', description: 'Een kort antwoord, daarna waarom.' },
    { label: 'Vergelijken', to: '/vergelijk/', description: 'Twee opties naast elkaar.' },
    { label: 'Koopgidsen', to: '/muntthee/koopgidsen/', description: 'Waar je op let voordat je koopt.' },
  ],
  megaMenuFooter: {
    question: 'Nieuw hier?',
    linkLabel: 'Lees hoe we kiezen',
    to: '/hoe-wij-werken/',
    note: 'Op basis van onderzoek, geen eigen proeven.',
  },
}

export const notice = {
  text: 'Wij verdienen een kleine commissie als je via onze links bij bol koopt. Dat kost jou niets.',
  short: 'Commissie via bol.com.',
  linkLabel: 'Hoe we verdienen',
  to: '/affiliate/',
}

const columns: FooterColumn[] = [
  {
    title: 'Ontdek',
    links: [
      { label: 'Muntthee', to: '/muntthee/' },
      { label: 'Accessoires', to: '/accessoires/' },
      { label: 'Beste lijsten', to: '/beste/' },
      { label: 'Vergelijkingen', to: '/vergelijk/' },
      { label: 'Koopgidsen', to: '/muntthee/koopgidsen/' },
    ],
  },
  {
    title: 'Over de site',
    links: [
      { label: 'Hoe wij werken', to: '/hoe-wij-werken/' },
      { label: 'Affiliate en bol.com', to: '/affiliate/' },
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

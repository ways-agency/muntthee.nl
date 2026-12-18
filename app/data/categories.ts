// Teksten van de categoriepagina's (rubrieken uit de navigatie). Onderwerpen gebruiken hun label
// uit de navigatie als titel. `featured`: paden van artikelen voor "Begin hier"; een pad dat (nog)
// niet bestaat, wordt overgeslagen.
export interface CategoryText {
  title: string
  intro: string
  listTitle: string
  featured: string[]
  cta: { title: string, text: string, label: string, to: string }
}

export const categories: Record<string, CategoryText> = {
  '/muntthee/': {
    title: 'Alles over muntthee',
    intro: 'Van soorten munt tot een goede kop: wat je wilt weten, in gewoon Nederlands. Per onderwerp een duidelijk antwoord, met bronnen waar het over gezondheid gaat.',
    listTitle: 'Alle artikelen over muntthee',
    featured: ['/beste/beste-muntthee', '/muntthee/verse-muntthee-zetten'],
    cta: {
      title: 'Eerste keer muntthee kopen?',
      text: 'Begin bij de koopgids. Daar staat wat je moet weten, wat je kunt overslaan en hoe we dat weten.',
      label: 'Lees de koopgids',
      to: '/muntthee/muntthee-kopen/',
    },
  },
  '/kruidenthee/': {
    title: 'Alles over kruidenthee',
    intro: 'Van kamille tot citroengras: welke kruidenthee er is, hoe je ze zet en waar je op let bij het kopen. Waar het over gezondheid gaat, noemen we de bron en geven we geen beloftes.',
    listTitle: 'Alle artikelen over kruidenthee',
    featured: [],
    cta: {
      title: 'Nog geen idee welke kruidenthee je wilt?',
      text: 'Begin bij de koopgidsen. Daar staat waar je op let voordat je koopt, en hoe we dat weten.',
      label: 'Bekijk de koopgidsen',
      to: '/koopgidsen/',
    },
  },
  '/accessoires/': {
    title: 'Accessoires voor muntthee',
    intro: 'Van theepot tot muntplant: alles om een goede kop muntthee te zetten. Per onderdeel een duidelijke keuze, met uitleg waarom en voor wie niet.',
    listTitle: 'Alle artikelen over accessoires',
    featured: [],
    cta: {
      title: 'Twijfel je welk item je nodig hebt?',
      text: 'Begin bij hoe je thee drinkt. Bij elk artikel staat voor wie het wel en niet past, en hoe we dat weten.',
      label: 'Bekijk de koopgidsen',
      to: '/koopgidsen/',
    },
  },
}

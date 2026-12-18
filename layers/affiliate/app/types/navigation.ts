// Vorm van de navigatiedata. De waarden zelf staan in de site (app/data/navigation.ts).

export type ArticleType = 'best-of' | 'comparison' | 'buyers-guide' | 'explainer'

export interface NavLink {
  label: string
  to: string
  /** Eén regel uitleg onder de link (megamenu, mobiel hoofdmenu). */
  description?: string
}

/** Een pagina onder een onderwerp (derde niveau in het mobiele menu). */
export interface NavArticle {
  label: string
  to: string
  type: ArticleType
}

/** Een onderwerp binnen een rubriek, zoals "Theepotten". Zonder `articles` gaat het direct naar `to`. */
export interface NavTopic extends NavLink {
  articles?: NavArticle[]
  /** Tekst van de rij "Alle …" bovenaan het derde niveau in het mobiele menu. */
  allLabel?: string
}

/** Een rubriek met een eigen kolom in het megamenu, zoals "Muntthee" of "Accessoires". */
export interface NavSection extends NavLink {
  topics: NavTopic[]
  /** Tekst van de rij "Alles over …" onderaan de kolom en bovenaan het mobiele niveau. */
  allLabel: string
}

export interface NavFeatured {
  label: string
  to: string
  title: string
  description: string
  /** Korte tekst in het gekleurde vlak, bijvoorbeeld "Top 7". */
  mark: string
  /** Paginatype van het uitgelichte artikel: bepaalt de kleur van het vlak. Zonder type: groen. */
  type?: ArticleType
}

export interface SiteNavigation {
  sections: NavSection[]
  /** Commerciële pagina's die direct in de balk staan, onder "Kiezen en vergelijken" in het megamenu. */
  direct: NavLink[]
  featured?: NavFeatured
  /** Label van de kolom met de directe links in het megamenu. */
  directLabel: string
  megaMenuLabel: string
  /** Zoekknop in de balk (icoon) en in de mobiele kop. */
  search?: NavLink
  /** Strook onderaan het megamenu. */
  megaMenuFooter?: { question: string, linkLabel: string, to: string, note: string }
}

export interface FooterColumn {
  title: string
  links: NavLink[]
}

export interface SiteFooterData {
  description: string
  columns: FooterColumn[]
  legalLeft: string
  legalRight: string
}

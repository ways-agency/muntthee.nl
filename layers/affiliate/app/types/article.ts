import type { ArticleType } from './navigation'

/** De velden van een artikel die lijsten, kaarten en het menu nodig hebben (zonder de tekst zelf). */
export interface ArticleSummary {
  path: string
  title: string
  description: string
  type: ArticleType
  category?: string
  updatedAt: string
  readingTime?: number
  products?: { ean: string, label?: string }[]
  featured?: boolean
  example?: boolean
}

/** Een kop of vast blok in de inhoudsopgave. */
export interface TocItem {
  id: string
  text: string
}

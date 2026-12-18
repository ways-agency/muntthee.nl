import { z } from '@nuxt/content'

// Frontmatter van een artikel. Sleutels in het Engels (vakterm), waarden en teksten in het Nederlands.
// De regels erachter staan in .claude/skills/ (per paginatype) en in AGENTS.md.

export const articleTypes = ['best-of', 'comparison', 'buyers-guide', 'explainer'] as const
export const searchIntents = ['informational', 'commercial', 'transactional', 'navigational'] as const

export const articleSchema = z.object({
  title: z.string(),
  description: z.string(),

  // Paginatype: bepaalt badge, opbouw en verplichte blokken.
  type: z.enum(articleTypes),

  // Zoekintentie, bepaald uit de zoekresultaten (niet geraden).
  intent: z.enum(searchIntents),
  primaryKeyword: z.string(),
  cluster: z.string().optional(),

  // Waar het artikel in het menu hoort: het pad van een rubriek of onderwerp uit de navigatie,
  // bijvoorbeeld /muntthee/ of /accessoires/theepotten/. Zo komt een beste lijst in /beste/
  // ook op de categoriepagina van zijn onderwerp terecht.
  category: z.string().optional(),

  // Uitgelicht in het megamenu en bovenaan de homepage. Zet dit bij hooguit één artikel.
  featured: z.boolean().default(false),

  // Voorbeeldartikel met placeholders: toont een duidelijke melding. Weghalen voor livegang.
  example: z.boolean().default(false),

  // Berekende velden: bij de build uit de tekst gehaald (build/computed-fields.ts). Niet zelf invullen.
  readingTime: z.number().optional(), // minuten
  wordCount: z.number().optional(),
  bolEans: z.array(z.string()).default([]), // EAN's uit de ::bol-card-blokken in de tekst
  internalLinks: z.array(z.string()).default([]), // interne links in de tekst (pad, zonder anker)

  publishedAt: z.string(),
  updatedAt: z.string(),

  // Verplicht: wat voegt deze pagina toe dat de huidige zoekresultaten niet hebben?
  // Een pagina zonder eigen bijdrage wordt niet gemerged (thin affiliate).
  ownContribution: z.string(),

  // Producten op bol.com, sleutel is de EAN (13 cijfers). Leeg bij pagina's zonder productkaarten.
  products: z.array(z.object({
    ean: z.string(),
    label: z.string().optional(),
  })).default([]),

  // Raakt de tekst aan gezondheid? Dan zijn bronnen verplicht (gecontroleerd door de checker).
  health: z.boolean().default(false),
  sources: z.array(z.object({
    title: z.string(),
    url: z.string(),
    checkedAt: z.string(),
  })).default([]),
})

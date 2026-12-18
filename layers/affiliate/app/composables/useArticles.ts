import type { ArticleSummary } from '../types/article'
import type { NavFeatured, SiteNavigation } from '../types/navigation'

/**
 * Alle artikelen zonder hun tekst, nieuwste eerst. Eén gedeelde query (zelfde sleutel) voor het menu,
 * de homepage en de lijstpagina's; bij de build komt dit in de payload van elke pagina.
 */
export function useArticles() {
  return useAsyncData('articles-summary', async () => {
    const items = await queryCollection('articles')
      .select('path', 'title', 'description', 'type', 'category', 'updatedAt', 'readingTime', 'products', 'featured', 'example')
      .all()
    return (items as ArticleSummary[]).sort(byUpdated)
  }, { default: () => [] as ArticleSummary[] })
}

/**
 * Vult de navigatie aan uit de content: per onderwerp de artikelen (derde niveau in het mobiele menu)
 * en het uitgelichte artikel (frontmatter `featured: true`), anders `fallback`.
 */
export function withArticles(navigation: SiteNavigation, articles: ArticleSummary[], fallback?: NavFeatured): SiteNavigation {
  const featured = articles.find(a => a.featured)
  return {
    ...navigation,
    sections: navigation.sections.map(section => ({
      ...section,
      topics: section.topics.map((topic) => {
        const own = articles.filter(a => inCategory(a, topic.to, true))
        return own.length
          ? { ...topic, articles: own.map(a => ({ label: a.title, to: articleLink(a.path), type: a.type })) }
          : topic
      }),
    })),
    featured: featured
      ? {
          label: 'Uitgelicht',
          to: articleLink(featured.path),
          title: featured.title,
          description: featured.description,
          mark: articleGlyph(featured),
          type: featured.type,
        }
      : (navigation.featured ?? fallback),
  }
}

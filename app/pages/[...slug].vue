<script setup lang="ts">
import type { ArticleSummary } from '#layers/affiliate/app/types/article'
import type { NavLink, NavSection, NavTopic } from '#layers/affiliate/app/types/navigation'
import { withoutTrailingSlash } from 'ufo'
import { categories } from '~/data/categories'
import { navigation } from '~/data/navigation'

// Eén route voor alles onder de rubrieken: eerst een artikel uit de collectie `articles`,
// anders een rubriek (/muntthee/) of onderwerp (/muntthee/soorten-munt/) uit de navigatie, anders 404.
// Let op: een artikel mag niet hetzelfde pad hebben als een onderwerp; het artikel wint dan.
const route = useRoute()
const path = withoutTrailingSlash(route.path) || '/'
const link = articleLink(path)

const { data: article } = await useAsyncData(`article-${path}`, () =>
  queryCollection('articles').path(path).first())

const section: NavSection | undefined = navigation.sections.find(s => s.to === link)
const topic: NavTopic | undefined = navigation.sections.flatMap(s => s.topics).find(t => t.to === link)
const topicSection = topic ? navigation.sections.find(s => s.topics.includes(topic)) : undefined

if (!article.value && !section && !topic) {
  throw createError({ statusCode: 404, statusMessage: 'Pagina niet gevonden', fatal: true })
}

const home: NavLink = { label: 'Home', to: '/' }

// Artikel
const articleCrumbs = computed<NavLink[]>(() => {
  const parent = parentLink(path, navigation)
  return parent ? [home, parent] : [home]
})

// Rubriek of onderwerp
const { data: articles } = await useArticles()
const owner = section ?? topicSection
const text = owner ? categories[owner.to] : undefined
const list = computed<ArticleSummary[]>(() =>
  (articles.value ?? []).filter(a => inCategory(a, link, Boolean(topic))))
const featured = computed<ArticleSummary[]>(() => {
  if (topic || !text) return []
  return text.featured
    .map(p => articles.value.find(a => a.path === p))
    .filter((a): a is ArticleSummary => Boolean(a))
})
const listCrumbs: NavLink[] = topicSection ? [home, { label: topicSection.label, to: topicSection.to }] : [home]

if (article.value) {
  useSeoMeta({
    title: article.value.title,
    description: article.value.description,
    ogTitle: article.value.title,
    ogDescription: article.value.description,
    ogType: 'article',
  })
}
else {
  const title = topic ? topic.label : text?.title ?? section!.label
  useSeoMeta({ title, description: topic?.description ?? text?.intro })
}
</script>

<template>
  <ArticleLayout v-if="article" :article="article" :breadcrumbs="articleCrumbs" />
  <ArticleListPage
    v-else
    :breadcrumbs="listCrumbs"
    :title="topic ? topic.label : (text?.title ?? owner!.label)"
    :crumb="topic ? topic.label : owner!.label"
    :intro="topic ? topic.description : text?.intro"
    :featured="featured"
    :articles="list"
    :list-title="topic ? `Alle artikelen over ${topic.label.toLowerCase()}` : (text?.listTitle ?? 'Alle artikelen')"
    :empty-text="topic ? `Over ${topic.label.toLowerCase()} komen binnenkort artikelen.` : undefined"
    :cta="text?.cta"
  >
    <template #illustration>
      <CategoryIllustration :section="owner!.to" />
    </template>
    <template #chips>
      <ChipLink :to="owner!.to" :current="!topic">
        Alles
      </ChipLink>
      <ChipLink v-for="t in owner!.topics" :key="t.to" :to="t.to" :current="t.to === topic?.to">
        {{ t.label }}
      </ChipLink>
    </template>
  </ArticleListPage>
</template>

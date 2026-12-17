<script setup lang="ts">
import type { ArticleType } from '#layers/affiliate/app/types/navigation'
import { navigation } from '~/data/navigation'

/**
 * Overzicht van alle artikelen van één paginatype (beste lijsten, vergelijkingen, koopgidsen),
 * met een filter op rubriek. Het filter werkt in de browser; zonder JavaScript zie je alles.
 */
const props = defineProps<{
  type: ArticleType
  title: string
  intro: string
  /** Drie korte uitleg-blokken: hoe lees je dit type pagina. */
  howTo: { title: string, items: { title: string, text: string }[] }
  listTitle: string
  cta: { title: string, text: string, label: string, to: string }
}>()

const { data: articles } = await useArticles()
const filter = ref<string>()

const ofType = computed(() => articles.value.filter(a => a.type === props.type))
const list = computed(() => filter.value ? ofType.value.filter(a => inCategory(a, filter.value!)) : ofType.value)

useSeoMeta({ title: props.title, description: props.intro })
</script>

<template>
  <ArticleListPage
    :breadcrumbs="[{ label: 'Home', to: '/' }]"
    :title="title"
    :intro="intro"
    :articles="list"
    :list-title="listTitle"
    :empty-text="filter ? 'In deze rubriek staat nog niets van dit type.' : 'Hier komen binnenkort artikelen.'"
    :cta="cta"
  >
    <template #chips>
      <ChipLink :current="!filter" @click="filter = undefined">
        Alles
      </ChipLink>
      <ChipLink v-for="s in navigation.sections" :key="s.to" :current="filter === s.to" @click="filter = s.to">
        {{ s.label }}
      </ChipLink>
    </template>
    <template #before>
      <section class="mb-14 md:mb-16">
        <h2 class="mb-5 font-display text-[26px] font-semibold tracking-tight md:text-[30px]">
          {{ howTo.title }}
        </h2>
        <div class="flex flex-wrap gap-6">
          <div v-for="item in howTo.items" :key="item.title" class="min-w-0 flex-[1_1_260px] border-t-2 border-primary pt-3.5">
            <h3 class="mb-1.5 font-display text-[21px] leading-tight font-semibold">
              {{ item.title }}
            </h3>
            <p class="text-base text-muted-foreground">
              {{ item.text }}
            </p>
          </div>
        </div>
      </section>
    </template>
  </ArticleListPage>
</template>

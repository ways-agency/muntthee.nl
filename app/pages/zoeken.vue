<script setup lang="ts">
import type { ArticleType } from '#layers/affiliate/app/types/navigation'
import type { SearchIndex, SearchResult } from '#layers/affiliate/app/utils/search'
import { navigation } from '~/data/navigation'

// Zoeken (?q=…). De site is statisch: de pagina zelf is zonder zoekopdracht gebouwd en toont dan alle
// artikelen. Met een zoekopdracht laadt de browser de zoekindex en zoekt daarin.
useSeoMeta({ title: 'Zoeken', description: 'Zoek in alle artikelen van muntthee.nl.', robots: 'noindex, follow' })

const route = useRoute()
const { data: articles } = await useArticles()

const query = ref('')
const input = ref('')
const type = ref<ArticleType>()
const index = ref<SearchIndex>()
const loading = ref(false)
const failed = ref(false)

const types: { value: ArticleType, label: string }[] = [
  { value: 'best-of', label: 'Beste lijsten' },
  { value: 'comparison', label: 'Vergelijkingen' },
  { value: 'buyers-guide', label: 'Koopgidsen' },
  { value: 'explainer', label: 'Uitleg' },
]

async function loadIndex() {
  if (index.value || loading.value) return
  loading.value = true
  failed.value = false
  try {
    index.value = await $fetch<SearchIndex>('/search-index.json')
  }
  catch {
    failed.value = true
  }
  finally {
    loading.value = false
  }
}

// Pas na het laden in de browser: de gebouwde pagina kent de zoekopdracht niet.
function readQuery() {
  const q = typeof route.query.q === 'string' ? route.query.q : ''
  query.value = q
  input.value = q
  if (q) loadIndex()
}
onMounted(readQuery)
watch(() => route.query.q, readQuery)

const results = computed<SearchResult[]>(() => {
  if (!query.value) {
    return articles.value.map(a => ({ path: a.path, title: a.title, type: a.type, snippet: { pre: a.description, hit: '', post: '' } }))
  }
  return index.value ? searchArticles(index.value, query.value) : []
})
const filtered = computed(() => type.value ? results.value.filter(r => r.type === type.value) : results.value)
const ready = computed(() => !query.value || Boolean(index.value))

const suggestions = computed(() => [
  ...navigation.sections[0]!.topics.slice(0, 2),
  ...(navigation.sections[1]?.topics.slice(0, 1) ?? []),
  navigation.direct[0]!,
])

function section(path: string) {
  return parentLink(path, navigation)?.label
}
</script>

<template>
  <div class="mx-auto max-w-[1200px] px-4 pb-20 md:px-8">
    <Breadcrumbs :items="[{ label: 'Home', to: '/' }]" current="Zoeken" />
    <h1 class="mb-6 font-display text-[34px] leading-[1.12] font-semibold tracking-tight [font-variation-settings:'opsz'_72] md:text-[52px] md:leading-[1.1]">
      Zoeken
    </h1>
    <div class="max-w-[720px]">
      <SearchField v-model="input" action="/zoeken/" label="Zoek in muntthee.nl" autofocus />
    </div>

    <nav aria-label="Filter op soort artikel" class="mt-6 mb-10 flex flex-wrap gap-2.5">
      <ChipLink :current="!type" @click="type = undefined">
        Alles
      </ChipLink>
      <ChipLink v-for="t in types" :key="t.value" :current="type === t.value" @click="type = t.value">
        {{ t.label }}
      </ChipLink>
    </nav>

    <div aria-live="polite">
      <p v-if="failed" class="text-muted-foreground">
        Zoeken lukt nu niet. Controleer je verbinding en
        <button type="button" class="font-semibold text-primary underline underline-offset-2" @click="loadIndex">
          probeer het opnieuw
        </button>.
      </p>

      <p v-else-if="!ready" class="text-muted-foreground">
        Even zoeken…
      </p>

      <template v-else-if="filtered.length">
        <p class="mb-5 text-muted-foreground">
          <template v-if="query">
            {{ filtered.length }} {{ filtered.length === 1 ? 'resultaat' : 'resultaten' }} voor <strong class="text-foreground">“{{ query }}”</strong>
          </template>
          <template v-else>
            Alle {{ filtered.length }} artikelen, nieuwste eerst
          </template>
        </p>
        <ul class="flex max-w-[820px] flex-col gap-4">
          <li v-for="r in filtered" :key="r.path">
            <NuxtLink
              :to="articleLink(r.path)"
              class="group flex flex-col gap-2 rounded-md border bg-card px-6 py-5 transition-[transform,box-shadow] duration-200 ease-snappy hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-14px_rgba(28,43,34,0.45)]"
            >
              <span class="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted-foreground">
                <TypeBadge :type="r.type" />
                {{ section(r.path) }}
              </span>
              <span class="font-display text-[22px] leading-tight font-semibold group-hover:underline group-hover:underline-offset-4 md:text-2xl">{{ r.title }}</span>
              <span class="text-base text-muted-foreground">{{ r.snippet.pre }}<mark v-if="r.snippet.hit" class="rounded-[4px] bg-badge-vergelijking text-foreground">{{ r.snippet.hit }}</mark>{{ r.snippet.post }}</span>
            </NuxtLink>
          </li>
        </ul>
      </template>

      <section v-else class="max-w-[820px]">
        <h2 class="mb-4 font-display text-[26px] leading-tight font-semibold tracking-tight md:text-[30px]">
          <template v-if="query">
            Niets gevonden voor “{{ query }}”
          </template>
          <template v-else>
            Nog geen artikelen van dit soort
          </template>
        </h2>
        <p class="mb-3 text-muted-foreground">
          Dat kan komen door een typefout of een woord dat wij anders gebruiken. Probeer dit:
        </p>
        <ul class="mb-8 list-disc pl-5">
          <li class="mb-1.5">
            Zoek op een korter of algemener woord, zoals “munt” of “theepot”.
          </li>
          <li class="mb-1.5">
            Controleer de spelling.
          </li>
          <li v-if="type">
            Zet het filter terug op “Alles”.
          </li>
          <li v-else>
            Kijk bij de onderwerpen hieronder.
          </li>
        </ul>
        <div class="flex flex-wrap gap-2.5">
          <ChipLink v-for="s in suggestions" :key="s.to" :to="s.to">
            {{ s.label }}
          </ChipLink>
        </div>
      </section>
    </div>
  </div>
</template>

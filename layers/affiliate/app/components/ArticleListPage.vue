<script setup lang="ts">
import type { ArticleSummary } from '../types/article'
import type { NavLink } from '../types/navigation'

/**
 * Opbouw van een categoriepagina (rubriek of onderwerp) en van de overzichten (beste lijsten,
 * vergelijkingen, koopgidsen): kop met illustratie, pillen, "Begin hier", alle artikelen en een vlak
 * met een vervolgstap. Teksten en keuzes komen van de pagina in de site.
 */
withDefaults(defineProps<{
  breadcrumbs: NavLink[]
  title: string
  /** Laatste stap van het kruimelpad (standaard de titel). */
  crumb?: string
  intro?: string
  /** Grote groene kaarten bovenaan ("Begin hier"). */
  featured?: ArticleSummary[]
  featuredTitle?: string
  articles: ArticleSummary[]
  listTitle: string
  emptyText?: string
  cta?: { title: string, text: string, label: string, to: string }
}>(), {
  crumb: undefined,
  intro: undefined,
  featured: () => [],
  featuredTitle: 'Begin hier',
  emptyText: 'Hier komen binnenkort artikelen.',
  cta: undefined,
})
</script>

<template>
  <div class="mx-auto max-w-[1200px] px-4 pb-20 md:px-8">
    <Breadcrumbs :items="breadcrumbs" :current="crumb ?? title" />

    <header class="mb-8 flex flex-wrap items-center gap-x-14 gap-y-8 md:mb-10">
      <div class="flex min-w-0 flex-[2_1_460px] flex-col gap-4">
        <h1 class="font-display text-[34px] leading-[1.12] font-semibold tracking-tight [font-variation-settings:'opsz'_72] md:text-[52px] md:leading-[1.1]">
          {{ title }}
        </h1>
        <p v-if="intro" class="max-w-[34em] text-lg text-muted-foreground md:text-[19px]">
          {{ intro }}
        </p>
      </div>
      <div v-if="$slots.illustration" aria-hidden="true" class="hidden min-w-0 flex-[1_1_260px] flex-wrap gap-3.5 sm:flex">
        <slot name="illustration" />
      </div>
    </header>

    <nav v-if="$slots.chips" aria-label="Onderdelen" class="mb-12 flex flex-wrap gap-2.5 md:mb-14">
      <slot name="chips" />
    </nav>

    <slot name="before" />

    <section v-if="featured.length" class="mb-14 md:mb-16">
      <h2 class="mb-5 font-display text-[26px] font-semibold tracking-tight md:text-[30px]">
        {{ featuredTitle }}
      </h2>
      <div class="flex flex-wrap gap-6">
        <NuxtLink
          v-for="article in featured"
          :key="article.path"
          :to="articleLink(article.path)"
          class="group flex min-h-60 min-w-0 flex-[1_1_440px] flex-col gap-3 rounded-lg bg-primary p-6 text-primary-foreground transition-[transform,box-shadow] duration-200 ease-snappy hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-14px_rgba(28,43,34,0.45)] md:p-8"
        >
          <span class="self-start rounded-pill bg-background px-3 py-0.5 text-sm font-semibold tracking-wide text-primary">{{ articleTypeConfig[article.type].label }}</span>
          <h3 class="font-display text-[26px] leading-[1.15] font-semibold tracking-tight md:text-[30px]">
            {{ article.title }}
          </h3>
          <p class="max-w-[30em] opacity-90">
            {{ article.description }}
          </p>
          <span class="mt-auto font-semibold group-hover:underline group-hover:underline-offset-4">Lees verder <span aria-hidden="true">→</span></span>
        </NuxtLink>
      </div>
    </section>

    <section class="mb-14 md:mb-16" aria-live="polite">
      <div class="mb-5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <h2 class="font-display text-[26px] font-semibold tracking-tight md:text-[30px]">
          {{ listTitle }}
        </h2>
        <span v-if="articles.length > 1" class="text-sm text-muted-foreground">Nieuwste eerst</span>
      </div>
      <ul v-if="articles.length" class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <li v-for="article in articles" :key="article.path" class="flex">
          <ArticleCard :article="article" class="w-full" />
        </li>
      </ul>
      <p v-else class="rounded-md border border-dashed bg-card px-5 py-6 text-muted-foreground">
        {{ emptyText }}
      </p>
    </section>

    <aside v-if="cta" class="flex flex-wrap items-center gap-x-10 gap-y-4 rounded-lg border border-primary-line bg-secondary px-6 py-6 md:px-8 md:py-7">
      <div class="min-w-0 flex-[1_1_360px]">
        <h2 class="mb-1.5 font-display text-2xl leading-tight font-semibold">
          {{ cta.title }}
        </h2>
        <p class="text-base text-muted-foreground">
          {{ cta.text }}
        </p>
      </div>
      <Button as-child size="lg">
        <NuxtLink :to="cta.to">
          {{ cta.label }}
        </NuxtLink>
      </Button>
    </aside>
  </div>
</template>

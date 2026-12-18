<script setup lang="ts">
import type { ArticleSummary } from '../types/article'
import type { NavLink } from '../types/navigation'

/**
 * Opbouw van elk artikel, voor alle vier de paginatypen: kruimelpad, kop (badge, titel, intro,
 * byline, datum, leestijd, "op basis van onderzoek"), inhoudsopgave en de tekst zelf.
 * Wat per type verschilt (korte-antwoordtabel, vijf punten, stappen, productkaarten) staat in de
 * Markdown als MDC-blok, zodat de opbouw per type in de skills staat en niet in code.
 */
const props = defineProps<{
  article: ArticleSummary & { body?: { value?: unknown } }
  breadcrumbs: NavLink[]
}>()

const { affiliate } = useAppConfig()
const toc = computed(() => tocFromBody(props.article.body))
</script>

<template>
  <div class="mx-auto max-w-[1200px] px-4 pb-20 md:px-8">
    <Breadcrumbs :items="breadcrumbs" :current="article.title" />

    <div
      v-if="article.example"
      role="note"
      class="mb-8 flex gap-3 rounded-md border-2 border-dashed border-badge-koopgids-foreground/40 bg-badge-koopgids/50 px-5 py-4 text-badge-koopgids-foreground"
    >
      <svg aria-hidden="true" class="mt-0.5 size-6 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9" /><path d="M12 7.5v5.5M12 16.5v.01" /></svg>
      <p>
        <strong>{{ affiliate.example.title }}</strong>
        {{ affiliate.example.text }}
      </p>
    </div>

    <header class="mb-10 flex max-w-[820px] flex-col gap-[18px] md:mb-12">
      <TypeBadge :type="article.type" class="self-start" />
      <h1 class="font-display text-[34px] leading-[1.12] font-semibold tracking-tight [font-variation-settings:'opsz'_72] md:text-[52px] md:leading-[1.1]">
        {{ article.title }}
      </h1>
      <p class="text-lg text-muted-foreground md:text-xl">
        {{ article.description }}
      </p>
      <p class="flex flex-col gap-y-1.5 text-sm text-muted-foreground sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-3 sm:gap-y-2 sm:[&>span]:after:ml-3 sm:[&>span]:after:text-muted-foreground/60 sm:[&>span]:after:content-['·'] sm:[&>span:last-child]:after:hidden">
        <span>{{ affiliate.byline }}</span>
        <span>Bijgewerkt <time :datetime="article.updatedAt">{{ formatDate(article.updatedAt) }}</time></span>
        <span v-if="article.readingTime">{{ article.readingTime }} min lezen</span>
        <span class="inline-flex items-center gap-1.5 font-semibold text-primary">
          <svg aria-hidden="true" class="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
          {{ affiliate.researchLabel }}
        </span>
      </p>
    </header>

    <div class="flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-14">
      <ArticleToc v-if="toc.length > 1" :items="toc" />
      <article class="min-w-0 max-w-[900px] flex-1">
        <ContentRenderer :value="article" class="article-prose" />
      </article>
    </div>
  </div>
</template>

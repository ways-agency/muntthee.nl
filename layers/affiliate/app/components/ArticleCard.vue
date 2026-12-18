<script setup lang="ts">
import type { ArticleSummary } from '../types/article'

/**
 * Artikelkaart (ArtikelKaart in het design): gekleurd vlak met een kort teken per paginatype,
 * badge, titel en datum. `size="lg"` (homepage) toont ook de beschrijving en de leestijd.
 */
const props = withDefaults(defineProps<{
  article: ArticleSummary
  size?: 'md' | 'lg'
  /** Kop-niveau van de titel, passend bij de pagina (h2 of h3). */
  headingLevel?: 'h2' | 'h3'
}>(), { size: 'md', headingLevel: 'h3' })

const config = computed(() => articleTypeConfig[props.article.type])
const glyph = computed(() => articleGlyph(props.article))
</script>

<template>
  <NuxtLink
    :to="articleLink(article.path)"
    class="group flex min-w-0 flex-col overflow-hidden rounded-md border bg-card transition-[transform,box-shadow] duration-200 ease-snappy hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-14px_rgba(28,43,34,0.45)]"
  >
    <div
      aria-hidden="true"
      class="flex items-end px-5 font-display leading-none font-semibold"
      :class="[config.cover, size === 'lg' ? 'h-[120px] pb-3.5 text-[44px]' : 'h-24 pb-3 text-[38px]']"
    >
      {{ glyph }}
    </div>
    <div class="flex flex-1 flex-col gap-2 px-5 pt-[18px] pb-[22px]" :class="size === 'lg' && 'gap-2.5 pt-5'">
      <span class="self-start rounded-pill px-2.5 py-0.5 text-sm font-semibold tracking-wide" :class="config.cover">{{ config.label }}</span>
      <component :is="headingLevel" class="font-display leading-tight font-semibold group-hover:underline group-hover:underline-offset-4" :class="size === 'lg' ? 'text-[21px]' : 'text-xl'">
        {{ article.title }}
      </component>
      <p v-if="size === 'lg'" class="text-[15px] leading-normal text-muted-foreground">
        {{ article.description }}
      </p>
      <p class="mt-auto pt-1.5 text-sm text-muted-foreground">
        Bijgewerkt <time :datetime="article.updatedAt">{{ formatDate(article.updatedAt) }}</time>
        <template v-if="size === 'lg' && article.readingTime">
          · {{ article.readingTime }} min lezen
        </template>
      </p>
    </div>
  </NuxtLink>
</template>

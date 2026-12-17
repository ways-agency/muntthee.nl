<script setup lang="ts">
import type { BolProduct } from '../types/product'

/**
 * Productkaart voor een product op bol.com. Alleen presentatie: de MDC-variant (::bol-card)
 * staat in components/content/BolCard.vue en haalt de data en de affiliatelink op.
 * Wat niet bekend is, blijft een placeholder in blokhaken. Er wordt nooit iets verzonnen.
 */
const props = defineProps<{
  product: BolProduct
  /** Affiliatelink naar bol.com. */
  href: string
  rank?: number | string
  /** Kort label, geen werkwoord: "Beste algemeen". */
  label?: string
}>()

const name = computed(() => props.product.name ?? '[Merk] [productnaam]')
const date = computed(() => formatDate(props.product.fetchedAt))
const stock = computed(() => {
  if (props.product.inStock === true) return { text: `Op voorraad per ${date.value}`, tone: 'ok' as const }
  if (props.product.inStock === false) return { text: `Tijdelijk uitverkocht per ${date.value}`, tone: 'out' as const }
  return { text: `[voorraad] per ${date.value}`, tone: 'unknown' as const }
})
</script>

<template>
  <div class="@container">
    <article
      class="grid grid-cols-1 gap-5 rounded-lg border bg-card p-5 text-card-foreground @min-[441px]:grid-cols-[130px_minmax(0,1fr)] @min-[441px]:gap-x-5 @min-[761px]:grid-cols-[170px_minmax(0,1fr)_232px] @min-[761px]:gap-6 @min-[761px]:p-6"
      :aria-label="name"
    >
      <!-- Foto -->
      <div class="@max-[440px]:max-w-[150px]">
        <img
          v-if="product.image"
          :src="product.image"
          :alt="name"
          width="170"
          height="170"
          loading="lazy"
          class="aspect-square w-full rounded-[16px] bg-card object-contain"
        >
        <div
          v-else
          class="flex aspect-square w-full flex-col items-center justify-center gap-2 rounded-[16px] border border-dashed border-primary-line bg-primary-soft p-3 text-center text-sm text-primary"
        >
          <svg aria-hidden="true" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h13v4a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6V9Z" /><path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17" /><path d="M8 3c-1 1.2 1 2 0 3.2M12 3c-1 1.2 1 2 0 3.2" /></svg>
          Productfoto via bol.com
        </div>
      </div>

      <!-- Inhoud -->
      <div class="flex min-w-0 flex-col gap-3">
        <span
          v-if="label || rank"
          class="inline-flex min-h-9 items-center gap-2 self-start rounded-pill bg-primary text-sm font-semibold text-primary-foreground"
          :class="rank ? 'py-1 pr-4 pl-1' : 'px-4'"
        >
          <span v-if="rank" class="inline-flex size-7 items-center justify-center rounded-pill bg-white font-display text-base leading-none font-bold text-primary">{{ rank }}</span>
          {{ label }}
        </span>
        <h3 class="font-display text-2xl leading-tight font-semibold tracking-tight">
          {{ name }}
        </h3>
        <div v-if="$slots.default" class="text-muted-foreground">
          <slot />
        </div>
        <ul v-if="product.specs?.length" class="flex flex-wrap gap-1.5">
          <li
            v-for="spec in product.specs"
            :key="spec"
            class="rounded-pill border bg-background px-2.5 py-0.5 text-sm"
          >
            {{ spec }}
          </li>
        </ul>
        <div v-if="$slots.pros || $slots.cons" class="flex flex-wrap gap-x-7 gap-y-4 pt-0.5">
          <div v-if="$slots.pros" class="min-w-[170px] flex-1">
            <p class="mb-1 text-[13px] font-semibold tracking-widest text-primary uppercase">
              Wat goed is
            </p>
            <div class="text-base [&_li]:my-0.5 [&_ul]:list-disc [&_ul]:pl-5">
              <slot name="pros" />
            </div>
          </div>
          <div v-if="$slots.cons" class="min-w-[170px] flex-1">
            <p class="mb-1 text-[13px] font-semibold tracking-widest text-stock-out uppercase">
              Let op
            </p>
            <div class="text-base [&_li]:my-0.5 [&_ul]:list-disc [&_ul]:pl-5">
              <slot name="cons" />
            </div>
          </div>
        </div>
      </div>

      <!-- Kooppaneel: prijs en voorraad zijn een momentopname van de build -->
      <div
        class="flex flex-col gap-2 border-t pt-4 @min-[441px]:col-span-full @min-[441px]:flex-row @min-[441px]:flex-wrap @min-[441px]:items-center @min-[441px]:gap-x-4 @min-[761px]:col-span-1 @min-[761px]:flex-col @min-[761px]:flex-nowrap @min-[761px]:items-stretch @min-[761px]:justify-center @min-[761px]:border-t-0 @min-[761px]:border-l @min-[761px]:pt-0 @min-[761px]:pl-6"
      >
        <span class="font-display text-[32px] leading-none font-semibold">{{ formatPrice(product.price) }}</span>
        <span
          class="inline-flex items-center gap-2 text-base font-semibold"
          :class="{ 'text-stock-ok': stock.tone === 'ok', 'text-stock-out': stock.tone === 'out', 'text-muted-foreground': stock.tone === 'unknown' }"
        >
          <span aria-hidden="true" class="size-2.5 rounded-full bg-current" />
          {{ stock.text }}
        </span>
        <Button
          as-child
          variant="buy"
          size="lg"
          class="group/buy @min-[441px]:ml-auto @min-[441px]:px-6 @min-[761px]:ml-0 @max-[440px]:w-full"
        >
          <a :href="href" rel="sponsored nofollow" target="_blank">
            Actuele prijs bij bol<span class="sr-only"> voor {{ name }} (opent in een nieuw tabblad)</span>
            <svg aria-hidden="true" class="size-4 transition-transform duration-200 ease-snappy group-hover/buy:translate-x-0.5 group-hover/buy:-translate-y-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M9 7h8v8" /></svg>
          </a>
        </Button>
        <span class="text-sm leading-snug text-muted-foreground @min-[441px]:order-last @min-[441px]:basis-full @min-[761px]:order-none @min-[761px]:basis-auto">
          Prijs per {{ date }}. Affiliatelink.
        </span>
      </div>
    </article>
  </div>
</template>

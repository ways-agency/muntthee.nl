<script setup lang="ts">
import type { TocItem } from '../types/article'

/**
 * Inhoudsopgave van een artikel. Desktop: vaste kolom rechts naast de tekst die meescrolt en de huidige kop markeert.
 * Mobiel: een uitklapblok bovenaan het artikel, zodat de tekst niet ver naar beneden zakt.
 */
const props = defineProps<{ items: TocItem[], label?: string }>()

const active = ref<string>()

// Huidige kop: de laatste kop die al voorbij de bovenkant van het scherm (plus wat marge) is.
function update() {
  let current = props.items[0]?.id
  for (const item of props.items) {
    const el = document.getElementById(item.id)
    if (el && el.getBoundingClientRect().top < 140) current = item.id
  }
  active.value = current
}

let frame = 0
function onScroll() {
  cancelAnimationFrame(frame)
  frame = requestAnimationFrame(update)
}

onMounted(() => {
  update()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  cancelAnimationFrame(frame)
})
</script>

<template>
  <!-- Desktop -->
  <nav :aria-label="label ?? 'In dit artikel'" class="sticky top-6 order-last hidden max-h-[calc(100vh-48px)] w-[220px] shrink-0 overflow-y-auto lg:block">
    <p class="mb-2.5 text-[13px] font-semibold tracking-[0.14em] text-primary uppercase">
      {{ label ?? 'In dit artikel' }}
    </p>
    <ul>
      <li v-for="item in items" :key="item.id">
        <a
          :href="`#${item.id}`"
          :aria-current="active === item.id ? 'location' : undefined"
          class="block border-l-2 py-1.5 pl-3.5 text-[15px] leading-snug transition-colors duration-150"
          :class="active === item.id ? 'border-primary font-semibold text-primary' : 'border-border text-muted-foreground hover:border-primary hover:text-foreground'"
        >
          {{ item.text }}
        </a>
      </li>
    </ul>
  </nav>

  <!-- Mobiel en tablet -->
  <details class="group w-full rounded-md border bg-card lg:hidden">
    <summary class="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 px-4 text-[13px] font-semibold tracking-[0.14em] text-primary uppercase [&::-webkit-details-marker]:hidden">
      {{ label ?? 'In dit artikel' }}
      <svg aria-hidden="true" class="size-5 transition-transform duration-200 ease-snappy group-open:rotate-180" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6" /></svg>
    </summary>
    <nav :aria-label="label ?? 'In dit artikel'" class="border-t px-4 pt-2 pb-3">
      <ul>
        <li v-for="item in items" :key="item.id">
          <a :href="`#${item.id}`" class="flex min-h-11 items-center border-l-2 border-border py-1.5 pl-3.5 text-base leading-snug text-muted-foreground hover:border-primary hover:text-foreground">
            {{ item.text }}
          </a>
        </li>
      </ul>
    </nav>
  </details>
</template>

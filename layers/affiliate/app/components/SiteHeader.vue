<script setup lang="ts">
import type { SiteNavigation } from '../types/navigation'

/**
 * Hoofdnavigatie: skip-link, commissiemelding, balk met megamenu "Ontdek" (desktop)
 * en drill-down lade (mobiel, zie MobileMenu). Alle waarden komen uit `navigation`.
 */
const props = defineProps<{
  name: string
  navigation: SiteNavigation
}>()

const route = useRoute()
const open = ref(false)
// Vastgezet = geopend met klik of toets. Dan sluit het menu niet meer als de muis weggaat.
const pinned = ref(false)
const trigger = ref<HTMLButtonElement>()
const panel = ref<HTMLElement>()
// Open en sluiten met het toetsenbord krijgt geen animatie (handeling die vaak herhaald wordt).
const instant = ref(false)
let hoverTimer: ReturnType<typeof setTimeout> | undefined

// Opent iets rustiger dan het sluit; met het toetsenbord helemaal zonder animatie.
const speed = computed(() => instant.value ? 'duration-0' : open.value ? 'duration-[180ms]' : 'duration-100')

// Kleur van het uitgelichte artikel volgt het paginatype (zonder type: groen, zoals een beste lijst).
const featuredCover = computed(() => articleTypeConfig[props.navigation.featured?.type ?? 'best-of'].cover)

const sectionActive = computed(() => props.navigation.sections.some(s => route.path.startsWith(s.to)))

// Klik of toets: vastzetten en de focus naar het eerste item.
async function openMenu() {
  clearTimeout(hoverTimer)
  open.value = true
  pinned.value = true
  await nextTick()
  panel.value?.querySelector<HTMLElement>('a')?.focus()
}

function close(returnFocus = false) {
  if (returnFocus) instant.value = true
  clearTimeout(hoverTimer)
  pinned.value = false
  if (!open.value) return
  open.value = false
  if (returnFocus) trigger.value?.focus()
}

function onTriggerClick(e: MouseEvent) {
  // detail 0 = het klikevent komt van een toets (Enter of spatie), niet van de muis.
  instant.value = e.detail === 0
  // Opende de muis het menu al met hover, dan zet een klik het vast in plaats van het te sluiten.
  if (open.value && !pinned.value) {
    pinned.value = true
    return
  }
  open.value ? close() : openMenu()
}

// Hover (alleen muis): kort wachten voor het openen, wat langer voor het sluiten, zodat de muis
// van de knop naar het paneel kan zonder dat het menu dichtklapt. De focus verandert niet.
function onHoverEnter(e: PointerEvent) {
  if (e.pointerType !== 'mouse') return
  clearTimeout(hoverTimer)
  if (open.value) return
  instant.value = false
  hoverTimer = setTimeout(() => { open.value = true }, 80)
}

function onHoverLeave(e: PointerEvent) {
  if (e.pointerType !== 'mouse') return
  clearTimeout(hoverTimer)
  if (!open.value || pinned.value) return
  hoverTimer = setTimeout(() => { open.value = false }, 220)
}

function onFocusOut(e: FocusEvent) {
  const next = e.relatedTarget as Node | null
  if (!next) return
  if (panel.value?.contains(next) || trigger.value?.contains(next)) return
  close()
}

function onPointerDown(e: PointerEvent) {
  const t = e.target as Node
  if (!panel.value?.contains(t) && !trigger.value?.contains(t)) close()
}

onMounted(() => document.addEventListener('pointerdown', onPointerDown))
onBeforeUnmount(() => {
  document.removeEventListener('pointerdown', onPointerDown)
  clearTimeout(hoverTimer)
})
watch(() => route.fullPath, () => close())
</script>

<template>
  <div class="relative z-40" @keydown.esc="close(true)">
    <a
      href="#main"
      class="absolute top-3 left-3 z-50 -translate-y-24 rounded-sm bg-foreground px-4 py-3 font-semibold text-background focus:translate-y-0 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-buy"
    >Naar de inhoud</a>

    <header class="relative z-10 bg-background">
      <div class="mx-auto flex max-w-[1200px] items-center justify-between gap-x-8 px-4 py-3 md:px-8 md:py-5">
        <NuxtLink to="/" :aria-label="`${name}, naar de homepage`" class="inline-flex items-center rounded-sm">
          <slot name="logo">
            <span class="font-display text-2xl font-semibold">{{ name }}</span>
          </slot>
        </NuxtLink>

        <nav :aria-label="'Hoofdmenu'" class="hidden items-center gap-1 text-base md:flex">
          <!-- Alleen als het menu open is, wordt het raakvlak groter: ::before vangt een trillende hand op bij de rand
               van de knop, ::after is een onzichtbare brug naar het paneel. Dicht zijn ze er niet, anders opent hover te vroeg. -->
          <button
            ref="trigger"
            type="button"
            aria-controls="megamenu"
            :aria-expanded="open"
            class="relative inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-pill px-3.5 font-semibold transition-[color,background-color,transform] duration-150 ease-snappy active:scale-[0.97]"
            :class="open ? `bg-primary text-primary-foreground before:absolute before:-inset-x-3 before:-top-2 before:bottom-0 before:content-[''] after:absolute after:inset-x-0 after:top-full after:h-6 after:content-['']` : sectionActive ? 'bg-secondary text-primary' : 'hover:bg-secondary'"
            @click="onTriggerClick"
            @focusout="onFocusOut"
            @pointerenter="onHoverEnter"
            @pointerleave="onHoverLeave"
          >
            Ontdek
            <svg aria-hidden="true" class="size-4 transition-transform duration-200 ease-snappy" :class="open && 'rotate-180'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6" /></svg>
          </button>
          <NuxtLink
            v-for="link in navigation.direct"
            :key="link.to"
            :to="link.to"
            active-class="!bg-secondary !text-primary !font-semibold"
            class="inline-flex min-h-11 items-center rounded-pill px-3.5 font-medium transition-[color,background-color,transform] duration-150 ease-snappy hover:bg-secondary active:scale-[0.97]"
          >
            {{ link.label }}
          </NuxtLink>
          <NuxtLink
            v-if="navigation.search"
            :to="navigation.search.to"
            :aria-label="navigation.search.label"
            active-class="!border-primary !text-primary"
            class="ml-2 inline-flex size-11 items-center justify-center rounded-pill border bg-card transition-[border-color,transform] duration-150 ease-snappy hover:border-primary active:scale-[0.97]"
          >
            <svg aria-hidden="true" class="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4.5 4.5" /></svg>
          </NuxtLink>
        </nav>

        <div class="flex items-center gap-2 md:hidden">
          <NuxtLink
            v-if="navigation.search"
            :to="navigation.search.to"
            :aria-label="navigation.search.label"
            class="inline-flex size-11 items-center justify-center rounded-pill border bg-card transition-transform duration-150 ease-snappy active:scale-[0.97]"
          >
            <svg aria-hidden="true" class="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4.5 4.5" /></svg>
          </NuxtLink>
          <MobileMenu :name="name" :navigation="navigation">
            <template #logo>
              <slot name="logo">
                <span class="font-display text-2xl font-semibold">{{ name }}</span>
              </slot>
            </template>
          </MobileMenu>
        </div>
      </div>
    </header>

    <!-- Megamenu (desktop): een overlay met scrim; geopend met klik of toets, niet alleen met hover -->
    <div class="hidden md:block">
      <div
        aria-hidden="true"
        class="fixed inset-0 z-0 bg-foreground/50 ease-out"
        :class="[open ? 'visible opacity-100 transition-opacity' : 'invisible opacity-0 transition-[opacity,visibility]', speed]"
      />
      <!-- Gewone CSS-overgangen (geen Vue <Transition>): als de muis terugkeert tijdens het sluiten draait de animatie
           vanaf de huidige stand om, in plaats van opnieuw bij nul te beginnen. visibility houdt het paneel uit de
           tabvolgorde; die gaat alleen mee in de overgang bij sluiten, zodat het paneel bij openen meteen focusbaar is. -->
      <div
        class="absolute inset-x-0 top-full z-10 origin-top ease-snappy"
        :class="[
          open
            ? 'visible translate-y-0 scale-100 opacity-100 transition-[opacity,translate,scale]'
            : 'invisible -translate-y-1.5 scale-[0.99] opacity-0 transition-[opacity,translate,scale,visibility]',
          speed,
          'motion-reduce:translate-y-0 motion-reduce:scale-100',
        ]"
        @pointerenter="onHoverEnter"
        @pointerleave="onHoverLeave"
      >
        <div class="mx-auto max-w-[1200px] px-8 pt-3 pb-2">
          <div
            id="megamenu"
            ref="panel"
            role="region"
            :aria-label="navigation.megaMenuLabel"
            class="overflow-hidden rounded-lg border bg-card shadow-[0_24px_48px_-28px_rgba(28,43,34,0.5)]"
            @focusout="onFocusOut"
          >
            <div class="flex flex-wrap gap-x-10 gap-y-7 px-8 pt-8 pb-7">
              <div v-for="section in navigation.sections" :key="section.to" class="min-w-0 flex-[1_1_180px]">
                <p class="mb-2 text-[13px] font-semibold tracking-[0.14em] text-primary uppercase">
                  {{ section.label }}
                </p>
                <NuxtLink
                  v-for="topic in section.topics"
                  :key="topic.to"
                  :to="topic.to"
                  class="block min-h-11 rounded-sm py-2.5 font-medium transition-colors duration-150 hover:text-primary hover:underline hover:underline-offset-4"
                >
                  {{ topic.label }}
                </NuxtLink>
                <NuxtLink :to="section.to" class="mt-1 inline-flex min-h-11 items-center gap-1 font-semibold text-primary hover:underline hover:underline-offset-4">
                  {{ section.allLabel }}
                  <span aria-hidden="true">→</span>
                </NuxtLink>
              </div>
              <div class="min-w-0 flex-[1.2_1_240px]">
                <p class="mb-2 text-[13px] font-semibold tracking-[0.14em] text-primary uppercase">
                  {{ navigation.directLabel }}
                </p>
                <NuxtLink
                  v-for="link in navigation.direct"
                  :key="link.to"
                  :to="link.to"
                  class="block min-h-11 rounded-sm py-2 font-medium transition-colors duration-150 hover:text-primary hover:underline hover:underline-offset-4"
                >
                  <span class="block">{{ link.label }}</span>
                  <span v-if="link.description" class="block text-sm leading-snug font-normal text-muted-foreground">{{ link.description }}</span>
                </NuxtLink>
              </div>
              <NuxtLink
                v-if="navigation.featured"
                :to="navigation.featured.to"
                class="flex min-w-0 flex-[1.3_1_260px] flex-col overflow-hidden rounded-md border bg-background transition-[transform,box-shadow] duration-200 ease-snappy hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-14px_rgba(28,43,34,0.45)]"
              >
                <div aria-hidden="true" class="flex h-[84px] items-end px-[18px] pb-2.5 font-display text-4xl leading-none font-semibold" :class="featuredCover">
                  {{ navigation.featured.mark }}
                </div>
                <div class="flex flex-col gap-1.5 px-[18px] pt-3.5 pb-[18px]">
                  <span class="self-start rounded-pill px-2.5 py-0.5 text-sm font-semibold tracking-wide" :class="featuredCover">{{ navigation.featured.label }}</span>
                  <span class="font-display text-xl leading-tight font-semibold">{{ navigation.featured.title }}</span>
                  <span class="text-sm leading-snug text-muted-foreground">{{ navigation.featured.description }}</span>
                </div>
              </NuxtLink>
            </div>
            <div v-if="navigation.megaMenuFooter" class="flex flex-wrap justify-between gap-x-6 gap-y-1.5 border-t bg-secondary px-8 py-3.5 text-[15px]">
              <span>
                {{ navigation.megaMenuFooter.question }}
                <NuxtLink :to="navigation.megaMenuFooter.to" class="font-semibold text-primary underline underline-offset-4 hover:no-underline">{{ navigation.megaMenuFooter.linkLabel }}</NuxtLink>
              </span>
              <span class="text-muted-foreground">{{ navigation.megaMenuFooter.note }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

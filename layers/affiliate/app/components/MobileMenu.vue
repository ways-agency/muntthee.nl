<script setup lang="ts">
import type { NavSection, NavTopic, SiteNavigation } from '../types/navigation'
import {
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogPortal,
  DialogRoot,
  DialogTitle,
  DialogTrigger,
} from 'reka-ui'

/**
 * Mobiel menu: een lade die per niveau dieper gaat (geen accordeon), zoals veel webwinkels.
 * Niveau 1 = hoofdmenu, 2 = onderwerpen van een rubriek, 3 = pagina's van een onderwerp.
 * Focus blijft in de lade, Escape gaat een niveau terug (op niveau 1: sluiten).
 */
const props = defineProps<{
  name: string
  navigation: SiteNavigation
  notice: { text: string, short?: string, linkLabel: string, to: string }
}>()

const open = ref(false)
const sectionIndex = ref<number>()
const topicIndex = ref<number>()
const direction = ref<'forward' | 'back'>('forward')
const backButton = ref<HTMLButtonElement>()
const closeButton = ref<HTMLButtonElement>()
const route = useRoute()

const section = computed<NavSection | undefined>(() =>
  sectionIndex.value === undefined ? undefined : props.navigation.sections[sectionIndex.value])
const topic = computed<NavTopic | undefined>(() =>
  section.value && topicIndex.value !== undefined ? section.value.topics[topicIndex.value] : undefined)
const level = computed(() => topic.value ? 3 : section.value ? 2 : 1)

const title = computed(() => topic.value?.label ?? section.value?.label ?? 'Menu')
const backLabel = computed(() => level.value === 3 ? section.value!.label : 'Menu')
const lead = computed(() => {
  if (topic.value) return { label: topic.value.allLabel ?? `Alles over ${topic.value.label.toLowerCase()}`, to: topic.value.to }
  if (section.value) return { label: section.value.allLabel, to: section.value.to }
  return undefined
})

async function focusLevel() {
  await nextTick()
  ;(level.value === 1 ? closeButton.value : backButton.value)?.focus()
}

function goDeeper(s: number, t?: number) {
  direction.value = 'forward'
  if (t === undefined) {
    sectionIndex.value = s
    topicIndex.value = undefined
  }
  else {
    topicIndex.value = t
  }
  focusLevel()
}

function goBack() {
  direction.value = 'back'
  if (topicIndex.value !== undefined) topicIndex.value = undefined
  else sectionIndex.value = undefined
  focusLevel()
}

function onEscape(e: Event) {
  if (level.value > 1) {
    e.preventDefault()
    goBack()
  }
}

function reset() {
  sectionIndex.value = undefined
  topicIndex.value = undefined
}

watch(() => route.fullPath, () => {
  open.value = false
})
watch(open, (isOpen) => {
  if (!isOpen) setTimeout(reset, 300)
})
</script>

<template>
  <DialogRoot v-model:open="open">
    <DialogTrigger as-child>
      <button
        type="button"
        class="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-pill bg-primary pr-4 pl-3 font-semibold text-primary-foreground transition-transform duration-150 ease-snappy active:scale-[0.97]"
      >
        <svg aria-hidden="true" class="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
        Menu
      </button>
    </DialogTrigger>

    <DialogPortal>
      <DialogContent
        data-slot="drawer-content"
        class="fixed inset-0 z-50 flex flex-col bg-background text-foreground"
        @escape-key-down="onEscape"
      >
        <DialogDescription class="sr-only">
          Navigeer door de rubrieken van de site. Met de terugknop ga je een niveau terug.
        </DialogDescription>

        <!-- Kop -->
        <div v-if="level === 1" class="bg-primary px-4 py-2 text-center text-sm leading-snug text-primary-foreground">
          {{ notice.short ?? notice.text }}
          <NuxtLink :to="notice.to" class="underline underline-offset-4 focus-visible:outline-white">{{ notice.linkLabel }}</NuxtLink>
        </div>
        <div class="flex items-center justify-between px-4 py-3">
          <NuxtLink v-if="level === 1" to="/" :aria-label="`${name}, naar de homepage`" class="inline-flex items-center rounded-sm">
            <slot name="logo">
              <span class="font-display text-2xl font-semibold">{{ name }}</span>
            </slot>
          </NuxtLink>
          <button
            v-else
            ref="backButton"
            type="button"
            :aria-label="`Terug naar ${backLabel}`"
            class="inline-flex min-h-11 cursor-pointer items-center gap-1 rounded-pill border bg-card pr-3.5 pl-2 font-semibold transition-transform duration-150 ease-snappy active:scale-[0.97]"
            @click="goBack"
          >
            <svg aria-hidden="true" class="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 6-6 6 6 6" /></svg>
            {{ backLabel }}
          </button>
          <DialogClose as-child>
            <button
              ref="closeButton"
              type="button"
              aria-label="Menu sluiten"
              class="inline-flex size-11 cursor-pointer items-center justify-center rounded-pill border bg-card transition-transform duration-150 ease-snappy active:scale-[0.97]"
            >
              <svg aria-hidden="true" class="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18" /></svg>
            </button>
          </DialogClose>
        </div>
        <DialogTitle
          :class="level === 1 ? 'sr-only' : 'mx-4 mt-2 mb-3 font-display text-[34px] leading-[1.1] font-semibold tracking-tight'"
        >
          {{ title }}
        </DialogTitle>

        <!-- Inhoud van het huidige niveau -->
        <div class="min-h-0 flex-1 overflow-y-auto overflow-x-hidden px-4 pb-5">
          <div :key="`${sectionIndex}-${topicIndex}`" :class="direction === 'forward' ? 'drawer-in-right' : 'drawer-in-left'">
            <NuxtLink
              v-if="lead"
              :to="lead.to"
              class="mb-2 flex min-h-[52px] items-center justify-between rounded-[16px] bg-secondary px-[18px] font-bold text-primary"
            >
              {{ lead.label }}
              <svg aria-hidden="true" class="size-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </NuxtLink>

            <!-- Niveau 1 -->
            <nav v-if="level === 1" aria-label="Hoofdmenu">
              <button
                v-for="(s, i) in navigation.sections"
                :key="s.to"
                type="button"
                class="group flex min-h-[60px] w-full cursor-pointer items-center justify-between gap-3 border-t py-2.5 text-left transition-colors duration-100 first:border-t-0 active:bg-secondary/60"
                @click="goDeeper(i)"
              >
                <span class="flex min-w-0 flex-col">
                  <span class="font-display text-2xl leading-tight font-semibold">{{ s.label }}</span>
                  <span v-if="s.description" class="text-sm leading-snug text-muted-foreground">{{ s.description }}</span>
                </span>
                <svg aria-hidden="true" class="size-[22px] shrink-0 text-primary transition-transform duration-200 ease-snappy group-active:translate-x-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6" /></svg>
              </button>
              <NuxtLink
                v-for="link in navigation.direct"
                :key="link.to"
                :to="link.to"
                class="flex min-h-[60px] items-center justify-between gap-3 border-t py-2.5 transition-colors duration-100 active:bg-secondary/60"
              >
                <span class="flex min-w-0 flex-col">
                  <span class="font-display text-2xl leading-tight font-semibold">{{ link.label }}</span>
                  <span v-if="link.description" class="text-sm leading-snug text-muted-foreground">{{ link.description }}</span>
                </span>
              </NuxtLink>
            </nav>

            <!-- Niveau 2 -->
            <nav v-else-if="level === 2" :aria-label="section!.label">
              <template v-for="(t, i) in section!.topics" :key="t.to">
                <button
                  v-if="t.articles?.length"
                  type="button"
                  class="group flex min-h-12 w-full cursor-pointer items-center justify-between gap-3 border-t py-1 text-left text-lg font-semibold transition-colors duration-100 first:border-t-0 active:bg-secondary/60"
                  @click="goDeeper(sectionIndex!, i)"
                >
                  {{ t.label }}
                  <svg aria-hidden="true" class="size-[22px] shrink-0 text-primary transition-transform duration-200 ease-snappy group-active:translate-x-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6" /></svg>
                </button>
                <NuxtLink v-else :to="t.to" class="flex min-h-12 items-center border-t py-1 text-lg font-semibold transition-colors duration-100 first:border-t-0 active:bg-secondary/60">
                  {{ t.label }}
                </NuxtLink>
              </template>
            </nav>

            <!-- Niveau 3 -->
            <nav v-else :aria-label="topic!.label">
              <NuxtLink
                v-for="a in topic!.articles"
                :key="a.to"
                :to="a.to"
                class="flex min-h-[60px] flex-col justify-center gap-1 border-t py-2.5 transition-colors duration-100 first:border-t-0 active:bg-secondary/60"
              >
                <span class="leading-snug font-semibold">{{ a.label }}</span>
                <TypeBadge :type="a.type" />
              </NuxtLink>
            </nav>

            <NuxtLink
              v-if="level === 1 && navigation.featured"
              :to="navigation.featured.to"
              class="mt-4 flex items-center gap-3.5 rounded-md border bg-card p-3"
            >
              <span aria-hidden="true" class="flex size-[72px] shrink-0 items-end rounded-[14px] bg-badge-beste pb-2 pl-2.5 font-display text-[22px] leading-none font-semibold whitespace-nowrap text-badge-beste-foreground">{{ navigation.featured.mark }}</span>
              <span class="flex min-w-0 flex-col gap-0.5">
                <span class="text-sm font-semibold text-primary">{{ navigation.featured.label }}</span>
                <span class="font-display text-lg leading-tight font-semibold">{{ navigation.featured.title }}</span>
              </span>
            </NuxtLink>
          </div>
        </div>
      </DialogContent>
    </DialogPortal>
  </DialogRoot>
</template>

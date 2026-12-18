<script setup lang="ts">
import type { NuxtError } from '#app'

// Foutpagina. Bij 404 het design "Niet gevonden": zoeken of verder bij een vaste plek.
const props = defineProps<{ error: NuxtError }>()
const notFound = computed(() => props.error.statusCode === 404)

useSeoMeta({ title: notFound.value ? 'Pagina niet gevonden' : 'Er ging iets mis', robots: 'noindex' })

const search = ref('')
const links = [
  { label: 'Naar de homepage', to: '/' },
  { label: 'Beste lijsten', to: '/beste/' },
  { label: 'Muntthee', to: '/muntthee/' },
  { label: 'Kruidenthee', to: '/kruidenthee/' },
  { label: 'Accessoires', to: '/accessoires/' },
]
</script>

<template>
  <NuxtLayout>
    <div class="mx-auto flex max-w-[1200px] flex-wrap items-center gap-x-16 gap-y-10 px-4 pt-8 pb-20 md:px-8 md:pt-12 md:pb-24">
      <div class="flex min-w-0 flex-[1_1_460px] flex-col gap-5">
        <p class="text-[13px] font-semibold tracking-[0.14em] text-primary uppercase">
          Foutmelding {{ error.statusCode }}
        </p>
        <h1 class="font-display text-[34px] leading-[1.12] font-semibold tracking-tight [font-variation-settings:'opsz'_72] md:text-[52px] md:leading-[1.1]">
          {{ notFound ? 'Deze pagina bestaat niet, of niet meer.' : 'Er ging iets mis.' }}
        </h1>
        <p class="max-w-[30em] text-lg text-muted-foreground md:text-xl">
          <template v-if="notFound">
            Misschien is het artikel verplaatst of heeft de link een typefout. Zoek verder, of begin bij een van deze plekken.
          </template>
          <template v-else>
            Probeer het later nog eens, of begin bij een van deze plekken.
          </template>
        </p>
        <div class="max-w-[520px]">
          <SearchField v-model="search" action="/zoeken/" label="Zoek in muntthee.nl" placeholder="Zoek in muntthee.nl" />
        </div>
        <div class="flex flex-wrap gap-2.5">
          <ChipLink v-for="link in links" :key="link.to" :to="link.to">
            {{ link.label }}
          </ChipLink>
        </div>
      </div>
      <div aria-hidden="true" class="w-full max-w-[420px] min-w-0 flex-[1_1_280px] rounded-[28px] bg-secondary px-5 pt-7 pb-5 text-center">
        <svg viewBox="0 0 200 200" class="block h-auto w-full"><circle cx="100" cy="100" r="78" fill="var(--paper)" opacity=".8" /><path d="M100 176C98 140 108 112 100 84C97 62 103 44 106 24" fill="none" stroke="var(--primary)" stroke-width="3" stroke-linecap="round" /><path d="M99 140C78 140 66 124 66 108C86 106 99 120 99 140Z" fill="var(--primary)" opacity=".85" /><path d="M101 112C122 112 134 96 134 80C114 78 101 92 101 112Z" fill="var(--primary)" /><path d="M103 66C94 66 88 58 88 50C98 49 103 56 103 66Z" fill="var(--primary)" opacity=".7" /></svg>
        <p class="mt-1.5 font-display text-[64px] leading-none font-semibold text-primary">
          {{ error.statusCode }}
        </p>
      </div>
    </div>
  </NuxtLayout>
</template>

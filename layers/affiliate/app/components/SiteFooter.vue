<script setup lang="ts">
import type { SiteFooterData } from '../types/navigation'

defineProps<{ name: string, footer: SiteFooterData, notice?: { text: string, linkLabel: string, to: string } }>()
</script>

<template>
  <footer class="bg-foreground text-[16px] leading-relaxed text-background">
    <div class="mx-auto flex max-w-[1200px] flex-wrap gap-x-14 gap-y-10 px-4 pt-9 pb-7 md:px-8 md:pt-14">
      <div class="flex min-w-0 flex-[2_1_320px] flex-col gap-3.5">
        <span class="font-display text-[28px] leading-none font-semibold">{{ name }}</span>
        <p class="max-w-[26em] opacity-85">
          {{ footer.description }}
        </p>
      </div>
      <nav v-for="column in footer.columns" :key="column.title" :aria-label="column.title" class="flex min-w-0 flex-[1_1_160px] flex-col">
        <span class="mb-1.5 text-[13px] font-semibold tracking-[0.14em] uppercase opacity-75">{{ column.title }}</span>
        <NuxtLink
          v-for="link in column.links"
          :key="link.to"
          :to="link.to"
          class="inline-flex min-h-11 items-center self-start opacity-90 outline-offset-2 transition-opacity duration-150 hover:underline hover:underline-offset-4 hover:opacity-100 focus-visible:outline-background"
        >
          {{ link.label }}
        </NuxtLink>
      </nav>
    </div>
    <div class="mx-auto max-w-[1200px] px-4 pb-9 md:px-8">
      <p v-if="notice" class="pb-5 text-sm opacity-85">
        {{ notice.text }}
        <NuxtLink :to="notice.to" class="underline underline-offset-4 outline-offset-2 hover:no-underline focus-visible:outline-background">{{ notice.linkLabel }}</NuxtLink>
      </p>
      <div class="flex flex-wrap justify-between gap-x-6 gap-y-2 border-t border-background/20 pt-5 text-sm opacity-85">
        <span>{{ footer.legalLeft }}</span>
        <span>{{ footer.legalRight }}</span>
      </div>
    </div>
  </footer>
</template>

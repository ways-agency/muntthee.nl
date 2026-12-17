<script setup lang="ts">
// ::how-we-assess. De vaste tekst komt uit app.config (affiliate.howWeAssess).
// De inhoud van het blok (optioneel) is de uitleg over de criteria voor deze categorie.
const { affiliate } = useAppConfig()
</script>

<template>
  <section id="zo-beoordelen-we" class="my-8 scroll-mt-6 rounded-md border border-primary-line bg-secondary p-5 sm:px-6">
    <h2 class="mb-3 font-display text-2xl leading-tight">
      Zo beoordelen we
    </h2>
    <div v-if="$slots.default" class="mb-4 [&_p]:my-2">
      <slot />
    </div>
    <div class="flex flex-wrap gap-x-8 gap-y-4">
      <div class="min-w-[240px] flex-1">
        <p class="mb-1.5 font-bold">
          Wat we bekeken
        </p>
        <p class="text-base text-muted-foreground">
          {{ affiliate.howWeAssess.looked }}
        </p>
      </div>
      <div class="min-w-[240px] flex-1">
        <p class="mb-1.5 font-bold">
          Wat we niet deden
        </p>
        <p class="text-base text-muted-foreground">
          {{ affiliate.howWeAssess.notDone }}
        </p>
      </div>
    </div>
  </section>
</template>

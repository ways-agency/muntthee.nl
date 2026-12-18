<script setup lang="ts">
/**
 * ::health-note{source="Voedingscentrum" url="https://…" checked-at="2026-12-17"}
 * De inhoud is wat bekend is, in neutrale woorden en met een bron. Nooit genezing, nooit "helpt tegen".
 * De disclaimer is vast (app.config: affiliate.healthDisclaimer).
 */
const props = defineProps<{
  source?: string
  url?: string
  checkedAt?: string
}>()

const { affiliate } = useAppConfig()
const checked = computed(() => formatDate(props.checkedAt))
</script>

<template>
  <section id="over-gezondheid" class="my-8 scroll-mt-6 rounded-md border bg-card px-5 py-5 sm:px-6">
    <h2 class="mb-2 font-display text-2xl leading-tight">
      Over gezondheid
    </h2>
    <div v-if="$slots.default" class="mb-2 [&_p]:my-2">
      <slot />
    </div>
    <p class="text-sm text-muted-foreground">
      Bron:
      <a v-if="url" :href="url" rel="nofollow noopener" class="underline underline-offset-4 hover:no-underline">{{ source ?? '[bron]' }}</a>
      <template v-else>
        {{ source ?? '[bron]' }}
      </template>,
      gecontroleerd op <time :datetime="checkedAt">{{ checked }}</time>.
      {{ affiliate.healthDisclaimer }}
    </p>
  </section>
</template>

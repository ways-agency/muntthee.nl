<script setup lang="ts">
import { CircleAlertIcon, LightbulbIcon } from '@lucide/vue'
/**
 * ::callout{type="tip"} of ::callout{type="let-op"} (en optioneel title="…").
 * Gezondheidsinformatie hoort NIET hier maar in ::health-note.
 */
const props = withDefaults(defineProps<{
  type?: 'tip' | 'let-op'
  title?: string
}>(), { type: 'tip' })

const heading = computed(() => props.title ?? (props.type === 'tip' ? 'Tip' : 'Let op'))
</script>

<template>
  <aside
    class="my-6 flex gap-3.5 rounded-md border p-4 sm:px-5"
    :class="type === 'tip'
      ? 'border-primary-line bg-secondary'
      : 'border-badge-koopgids bg-badge-koopgids/40'"
  >
    <LightbulbIcon
      v-if="type === 'tip'"
      aria-hidden="true" class="mt-0.5 size-6 shrink-0 text-primary" :stroke-width="1.8"
    />
    <CircleAlertIcon
      v-else
      aria-hidden="true" class="mt-0.5 size-6 shrink-0 text-stock-out" :stroke-width="1.8"
    />
    <div class="min-w-0 [&_p]:my-1.5">
      <p class="font-bold" :class="type === 'tip' ? 'text-primary' : 'text-stock-out'">
        {{ heading }}
      </p>
      <slot />
    </div>
  </aside>
</template>

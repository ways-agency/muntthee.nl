<script setup lang="ts">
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
    <svg
      v-if="type === 'tip'"
      aria-hidden="true" class="mt-0.5 size-6 shrink-0 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"
    ><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3Z" /></svg>
    <svg
      v-else
      aria-hidden="true" class="mt-0.5 size-6 shrink-0 text-stock-out" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"
    ><circle cx="12" cy="12" r="9" /><path d="M12 7.5v5.5M12 16.5v.01" /></svg>
    <div class="min-w-0 [&_p]:my-1.5">
      <p class="font-bold" :class="type === 'tip' ? 'text-primary' : 'text-stock-out'">
        {{ heading }}
      </p>
      <slot />
    </div>
  </aside>
</template>

<script setup lang="ts">
/**
 * ::short-answer, het korte antwoord in een groen vlak.
 *   ::short-answer            gewone tekst
 *   ::short-answer{size="lg"}  grotere tekst (bijvoorbeeld "het antwoord in twee zinnen")
 *   ::short-answer{columns}   naast elkaar, één alinea per kolom; een vetgedrukt begin wordt de kop van de kolom
 */
defineProps<{ size?: 'lg', columns?: boolean }>()
</script>

<template>
  <div
    class="my-6 rounded-md border border-primary-line bg-secondary px-5 py-5 sm:px-6 [&_p]:m-0 [&_p>strong:first-child]:mb-1.5 [&_p>strong:first-child]:block [&_p>strong:first-child]:text-primary"
    :class="[
      size === 'lg' ? 'text-lg md:text-xl' : '',
      columns ? 'grid gap-x-8 gap-y-4 sm:grid-cols-2 [&_p]:text-base' : 'flex flex-col gap-3',
    ]"
  >
    <slot />
  </div>
</template>

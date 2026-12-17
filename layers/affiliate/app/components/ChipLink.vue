<script setup lang="ts">
/**
 * Pil voor onderwerpen en filters. Met `to` een link, zonder `to` een knop (bijvoorbeeld een filter).
 * `current` markeert de actieve keuze (aria-current bij een link, aria-pressed bij een knop).
 */
const props = defineProps<{ to?: string, current?: boolean }>()
defineEmits<{ click: [MouseEvent] }>()

const classes = computed(() => [
  'inline-flex min-h-11 cursor-pointer items-center rounded-pill border-[1.5px] px-[18px] text-base font-semibold transition-[background-color,border-color,color,transform] duration-150 ease-snappy active:scale-[0.97]',
  props.current
    ? 'border-primary bg-primary text-primary-foreground'
    : 'border-primary-line bg-card text-primary hover:border-primary',
])
</script>

<template>
  <NuxtLink v-if="to" :to="to" :class="classes" :aria-current="current ? 'page' : undefined">
    <slot />
  </NuxtLink>
  <button v-else type="button" :class="classes" :aria-pressed="current ?? false" @click="$emit('click', $event)">
    <slot />
  </button>
</template>

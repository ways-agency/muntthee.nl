<script setup lang="ts">
import type { ArticleType } from '../types/navigation'

const props = defineProps<{ type: ArticleType }>()

const config = {
  'best-of': { label: 'Beste lijst', variant: 'beste' },
  'comparison': { label: 'Vergelijking', variant: 'vergelijking' },
  'buyers-guide': { label: 'Koopgids', variant: 'koopgids' },
  'explainer': { label: 'Uitleg', variant: 'uitleg' },
} as const

const current = computed(() => config[props.type])
</script>

<template>
  <Badge :variant="current.variant">
    {{ current.label }}
  </Badge>
</template>

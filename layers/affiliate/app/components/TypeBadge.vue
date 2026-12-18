<script setup lang="ts">
import type { ArticleType } from '../types/navigation'

const props = defineProps<{ type: ArticleType }>()

const current = computed(() => articleTypeConfig[props.type])
</script>

<template>
  <Badge :variant="current.variant">
    {{ current.label }}
  </Badge>
</template>

<script setup lang="ts">
import type { NavLink } from '../types/navigation'

/** Kruimelpad. De laatste stap is de huidige pagina (geen link). */
defineProps<{ items: NavLink[], current: string }>()
</script>

<template>
  <nav aria-label="Kruimelpad" class="pt-2 pb-6 text-sm text-muted-foreground">
    <ol class="flex flex-wrap gap-x-1.5 gap-y-1">
      <li v-for="item in items" :key="item.to" class="flex gap-1.5">
        <NuxtLink :to="item.to" class="underline decoration-primary-line underline-offset-[3px] hover:decoration-primary">
          {{ item.label }}
        </NuxtLink>
        <span aria-hidden="true">/</span>
      </li>
      <li aria-current="page">
        {{ current }}
      </li>
    </ol>
  </nav>
</template>

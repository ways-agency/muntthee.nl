<script setup lang="ts">
useHead({
  htmlAttrs: { lang: 'nl' },
  titleTemplate: title => title && !title.startsWith('Muntthee.nl') ? `${title} | muntthee.nl` : (title || 'muntthee.nl'),
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

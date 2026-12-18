<script setup lang="ts">
// ::affiliate-notice, vaste tekst uit app.config (affiliate.notice). Staat boven de eerste affiliatelink.
const { affiliate } = useAppConfig()
</script>

<template>
  <p class="my-6 rounded-sm border bg-card px-3.5 py-2.5 text-sm text-muted-foreground">
    {{ affiliate.notice }}
    <NuxtLink
      v-if="affiliate.noticeLink?.to"
      :to="affiliate.noticeLink.to"
      class="font-normal text-primary underline decoration-primary-line underline-offset-[3px] hover:decoration-primary"
    >{{ affiliate.noticeLink.label }}</NuxtLink>
  </p>
</template>

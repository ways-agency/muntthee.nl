<script setup lang="ts">
import { featuredFallback, footer, navigation, notice } from '~/data/navigation'

// Het menu krijgt de artikelen per onderwerp en het uitgelichte artikel uit de content.
const { data: articles } = await useArticles()
const nav = computed(() => withArticles(navigation, articles.value, featuredFallback))
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <SiteHeader name="muntthee.nl" :navigation="nav">
      <template #logo>
        <SiteLogo />
      </template>
    </SiteHeader>
    <main id="main" tabindex="-1" class="flex-1 outline-none">
      <slot />
    </main>
    <SiteFooter name="muntthee.nl" :footer="footer" :notice="notice" />
  </div>
</template>

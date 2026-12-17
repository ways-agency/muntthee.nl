<script setup lang="ts">
import { footer, navigation, notice } from '~/data/navigation'
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <SiteHeader name="muntthee.nl" :navigation="navigation">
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

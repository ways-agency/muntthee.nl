<script setup lang="ts">
/** :::option-card{title="Kies builtjes als je…"}, een kaart binnen ::option-cards. */
defineProps<{ title: string }>()
</script>

<template>
  <div class="rounded-md border bg-card px-5 py-5 sm:px-6 [&_li]:mb-1.5 [&_p]:my-2 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:text-base">
    <p class="!mt-0 mb-2.5 font-display text-[22px] leading-tight font-semibold">
      {{ title }}
    </p>
    <slot />
  </div>
</template>

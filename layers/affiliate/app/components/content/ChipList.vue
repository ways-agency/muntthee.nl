<script setup lang="ts">
/**
 * ::chip-list, een korte opsomming als pillen (bijvoorbeeld "wat heb je nodig").
 *
 *   ::chip-list
 *   - Verse munt, [x] takjes
 *   - Glas of theepot
 *   ::
 */
</script>

<template>
  <div class="my-6 [&_li]:inline-flex [&_li]:min-h-11 [&_li]:items-center [&_li]:rounded-pill [&_li]:border [&_li]:bg-card [&_li]:px-4 [&_li]:text-base [&_li]:font-semibold [&_ul]:flex [&_ul]:list-none [&_ul]:flex-wrap [&_ul]:gap-2.5 [&_ul]:p-0">
    <slot />
  </div>
</template>

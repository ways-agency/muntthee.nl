<script setup lang="ts">
// Iconen in de kop van een categoriepagina (uit het design). Alleen decoratie.
defineProps<{ section: string }>()
</script>

<template>
  <template v-if="section === '/muntthee/'">
    <CategoryIcon><path d="M12 21c-.3-5 .8-9 0-14" /><path d="M12 14c-4 0-6-2.5-6-5 3.5-.3 6 2 6 5Z" /><path d="M12 10c4 0 6-2.5 6-5-3.5-.3-6 2-6 5Z" /></CategoryIcon>
    <CategoryIcon><path d="M5 10h11v3a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5v-3Z" /><path d="M16 11h1a2 2 0 0 1 0 4h-1M9 7c0-1 1-1 1-2M12 7c0-1 1-1 1-2" /></CategoryIcon>
    <CategoryIcon><path d="M8 6h8v2H8zM7 8h10v11a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V8Z" /><path d="M7 12h10" /></CategoryIcon>
    <CategoryIcon><path d="M5 5a2 2 0 0 1 2-2h11v16H7a2 2 0 0 0-2 2V5Z" /><path d="M9 7h6M9 10h6" /></CategoryIcon>
  </template>
  <template v-else-if="section === '/kruidenthee/'">
    <CategoryIcon><path d="M12 21V9" /><path d="M12 15c-4 0-6-2.5-6-5 3.5-.3 6 2 6 5Z" /><path d="M12 11c4 0 6-2.5 6-5-3.5-.3-6 2-6 5Z" /><path d="M12 9c-1.5-1-1.5-3.5 0-5 1.5 1.5 1.5 4 0 5Z" /></CategoryIcon>
    <CategoryIcon><circle cx="12" cy="12" r="2.2" /><path d="M12 9.8V4.5M12 14.2v5.3M9.8 12H4.5M14.2 12h5.3M10.4 10.4 6.6 6.6M13.6 13.6l3.8 3.8M13.6 10.4l3.8-3.8M10.4 13.6l-3.8 3.8" /></CategoryIcon>
    <CategoryIcon><path d="M5 10h11v3a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5v-3Z" /><path d="M16 11h1a2 2 0 0 1 0 4h-1M9 7c0-1 1-1 1-2M12 7c0-1 1-1 1-2" /></CategoryIcon>
    <CategoryIcon><path d="M8 6h8v2H8zM7 8h10v11a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V8Z" /><path d="M7 12h10" /></CategoryIcon>
  </template>
  <template v-else-if="section === '/accessoires/'">
    <CategoryIcon><path d="M5 10h11v3a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5v-3Z" /><path d="M16 11l3-2M5 11H4a2 2 0 0 0 0 4h1M8 10V8.5h5V10" /></CategoryIcon>
    <CategoryIcon><path d="M7 4h10l-1.2 15a1 1 0 0 1-1 1H9.2a1 1 0 0 1-1-1L7 4Z" /><path d="M7.4 9h9.2" /></CategoryIcon>
    <CategoryIcon><circle cx="12" cy="13" r="5" /><path d="M12 8V3M10 3h4M9.5 12h5M9.5 14.5h5" /></CategoryIcon>
    <CategoryIcon><path d="M8 20h8l-1-5H9l-1 5ZM12 15V8M12 10c-4 0-5-3-5-5 4 0 5 2 5 5ZM12 8c3 0 5-2 5-4-3 0-5 1-5 4Z" /></CategoryIcon>
  </template>
</template>

<script setup lang="ts">
/**
 * ::related-link{to="/accessoires/theepot-kiezen/" title="Welke theepot past bij muntthee?" label="Koopgids"}
 * Een opvallende interne link naar een artikel dat helpt bij deze pagina.
 */
defineProps<{ to: string, title: string, label?: string, intro?: string }>()
</script>

<template>
  <NuxtLink
    :to="to"
    class="my-6 flex min-h-14 items-center justify-between gap-4 rounded-[16px] border bg-card px-[18px] py-3 transition-[border-color,transform] duration-150 ease-snappy hover:border-primary active:scale-[0.99]"
  >
    <span>
      <span class="block text-sm text-muted-foreground">{{ intro ?? 'Handig bij dit artikel' }}</span>
      <span class="font-bold">{{ title }}</span>
    </span>
    <span class="font-semibold whitespace-nowrap text-primary">{{ label ?? 'Lees verder' }} <span aria-hidden="true">→</span></span>
  </NuxtLink>
</template>

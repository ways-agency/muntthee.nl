<script setup lang="ts">
/**
 * Zoekveld in pilvorm. Werkt ook zonder JavaScript: een gewoon formulier naar de zoekpagina (?q=…).
 * Met JavaScript blijft de bezoeker op de pagina en verandert alleen de zoekopdracht.
 */
const props = withDefaults(defineProps<{
  /** Pad van de zoekpagina. */
  action: string
  label: string
  placeholder?: string
  autofocus?: boolean
}>(), { placeholder: undefined, autofocus: false })

const model = defineModel<string>({ default: '' })
const router = useRouter()
const input = ref<HTMLInputElement>()

onMounted(() => {
  if (props.autofocus && !model.value) input.value?.focus()
})

function submit() {
  router.push({ path: props.action, query: model.value.trim() ? { q: model.value.trim() } : {} })
}
</script>

<template>
  <form role="search" :action="action" method="get" class="w-full" @submit.prevent="submit">
    <div class="flex min-h-14 items-center gap-3 rounded-pill border-[1.5px] border-primary-line bg-card py-1.5 pr-1.5 pl-5 transition-colors duration-150 focus-within:border-primary focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-ring">
      <svg aria-hidden="true" class="size-[22px] shrink-0 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
      <input
        ref="input"
        v-model="model"
        type="search"
        name="q"
        :aria-label="label"
        :placeholder="placeholder"
        class="min-w-0 flex-1 bg-transparent text-lg outline-none placeholder:text-muted-foreground [&::-webkit-search-cancel-button]:hidden"
      >
      <Button type="submit">
        Zoek
      </Button>
    </div>
  </form>
</template>

<script setup lang="ts">
/**
 * MDC-component voor een productkaart in een artikel:
 *
 *   ::bol-card{ean="…" rank="1" label="Beste algemeen"}
 *   Eén zin uitleg.
 *
 *   #pros
 *   - …
 *   #cons
 *   - …
 *   ::
 */
const props = defineProps<{
  ean: string
  rank?: number | string
  label?: string
}>()

const config = useRuntimeConfig()
const valid = isValidEan(props.ean)
if (!valid) {
  console.error(`[bol-card] Ongeldige EAN "${props.ean}": de kaart wordt niet getoond.`)
}

const product = await useBolProduct(props.ean)
const href = bolAffiliateUrl({
  ean: props.ean,
  siteCode: config.public.bolSiteCode,
  productUrl: product.url,
  name: product.name,
})
</script>

<template>
  <ProductCard v-if="valid" :product="product" :href="href" :rank="rank" :label="label" class="my-8">
    <template v-if="$slots.default" #default>
      <MDCSlot unwrap="p" />
    </template>
    <template v-if="$slots.pros" #pros>
      <slot name="pros" />
    </template>
    <template v-if="$slots.cons" #cons>
      <slot name="cons" />
    </template>
  </ProductCard>
</template>

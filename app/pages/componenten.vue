<script setup lang="ts">
import type { BolProduct } from '#layers/affiliate/app/types/product'

// Testpagina voor de basiscomponenten. Niet voor lezers: noindex en niet in de sitemap (zie nuxt.config.ts).
// Verwijderen of afschermen voordat de site live gaat.
useSeoMeta({ title: 'Componenten (test)', robots: 'noindex, nofollow' })

const testProduct: BolProduct = {
  ean: '8710000000000',
  name: 'Voorbeeldproduct (testdata)',
  specs: ['Testspec A', 'Testspec B'],
  price: 12.95,
  inStock: true,
  fetchedAt: '2026-12-17',
}
const soldOut: BolProduct = { ...testProduct, name: 'Voorbeeldproduct dat is uitverkocht (testdata)', inStock: false }
const placeholder: BolProduct = { ean: '8710000000000' }

</script>

<template>
  <div class="mx-auto flex max-w-[1200px] flex-col gap-12 px-4 py-10 md:px-8 md:py-14">
    <div>
      <h1 class="font-display text-4xl md:text-5xl">
        Componenten (test)
      </h1>
      <p class="mt-2 max-w-prose text-muted-foreground">
        Alle basiscomponenten op één pagina. Productdata is testdata of een placeholder.
      </p>
    </div>

    <section class="flex flex-col gap-4">
      <h2 class="font-display text-3xl">
        Type-badges en knoppen
      </h2>
      <div class="flex flex-wrap gap-2">
        <TypeBadge type="best-of" />
        <TypeBadge type="comparison" />
        <TypeBadge type="buyers-guide" />
        <TypeBadge type="explainer" />
      </div>
      <div class="flex flex-wrap gap-3">
        <Button>Primair</Button>
        <Button variant="secondary">
          Secundair
        </Button>
        <Button variant="outline">
          Omlijnd
        </Button>
        <Button variant="ghost">
          Ghost
        </Button>
        <Button variant="link">
          Link
        </Button>
        <Button variant="buy">
          Koopknop (alleen in kaart)
        </Button>
      </div>
    </section>

    <section class="flex flex-col gap-6">
      <h2 class="font-display text-3xl">
        Productkaart
      </h2>
      <ProductCard :product="placeholder" href="#" rank="1" label="Beste algemeen">
        <p>Placeholders: er is nog geen productdata, dus er staat niets verzonnen.</p>
        <template #pros>
          <ul><li>Eerste punt</li><li>Tweede punt</li></ul>
        </template>
        <template #cons>
          <ul><li>Eén punt om op te letten</li></ul>
        </template>
      </ProductCard>
      <ProductCard :product="testProduct" href="#" label="Voorbeeld: losse blaadjes">
        <p>Zonder rang, zoals in een koopgids of vergelijking. Met testdata.</p>
      </ProductCard>
      <ProductCard :product="soldOut" href="#" rank="2" label="Beste budget" />
      <div class="max-w-[420px]">
        <p class="mb-2 text-sm text-muted-foreground">
          Smalle kolom (420px), de kaart past zich aan zijn eigen breedte aan:
        </p>
        <ProductCard :product="testProduct" href="#" rank="3" label="Beste cadeau">
          <p>Een korte uitleg.</p>
        </ProductCard>
      </div>
    </section>

    <section class="flex max-w-3xl flex-col gap-2">
      <h2 class="font-display text-3xl">
        Vaste blokken en callouts
      </h2>
      <p class="text-muted-foreground">
        In een artikel schrijf je deze als <code>::affiliate-notice</code>, <code>::callout{type="tip"}</code>,
        <code>::how-we-assess</code> en <code>::health-note</code>.
      </p>
      <AffiliateNotice />
      <Callout type="tip">
        <p>Een tip in lopende tekst, met <strong>vet</strong> en een <NuxtLink to="/componenten/">link</NuxtLink>.</p>
      </Callout>
      <Callout type="let-op">
        <p>Een waarschuwing over iets wat mis kan gaan.</p>
      </Callout>
      <HowWeAssess>
        <p>Voor deze categorie letten we op [criterium 1] en [criterium 2].</p>
      </HowWeAssess>
      <HealthNote source="[bron]" checked-at="2026-12-17">
        <p>[Wat bekend is, in neutrale woorden.]</p>
      </HealthNote>
    </section>
  </div>
</template>

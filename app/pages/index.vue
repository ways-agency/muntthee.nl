<script setup lang="ts">
// Homepage, volgens het design: kop met plaat, vier paden, nieuwste artikelen, hoe we werken
// en één keer de gezondheidsboodschap.
useSeoMeta({
  title: 'Muntthee.nl, onafhankelijke gids over muntthee',
  description: 'Alles over muntthee en wat je erbij gebruikt: soorten, zetten, bewaren, theepotten en glazen. Eerlijk, in gewoon Nederlands.',
})

const { data: articles } = await useArticles()
const latest = computed(() => articles.value.slice(0, 4))
const featured = computed(() => articles.value.find(a => a.featured))

const paths = [
  { nr: '01', title: 'Muntthee', text: 'Verse of gedroogde munt, soorten, zetten en bewaren. De kern van de site.', cta: 'Alles over muntthee', to: '/muntthee/' },
  { nr: '02', title: 'Accessoires', text: 'Theepotten, glazen, infusers en planten om zelf munt te kweken.', cta: 'Bekijk accessoires', to: '/accessoires/' },
  { nr: '03', title: 'Beste lijsten', text: 'Een kort antwoord bovenaan, daaronder waarom we dat zo zien.', cta: 'Naar de lijsten', to: '/beste/' },
  { nr: '04', title: 'Vergelijkingen', text: 'Twee opties naast elkaar, met een duidelijke keuze aan het eind.', cta: 'Vergelijk zelf', to: '/vergelijk/' },
]

const promises = [
  { title: 'Op basis van onderzoek', text: 'We lezen specificaties en ervaringen van kopers. Waar we iets niet zelf geproefd hebben, zeggen we dat ook.' },
  { title: 'Open over geld', text: 'Bij elke productkaart staat dat het een affiliatelink is. Prijzen zijn een momentopname: de actuele prijs staat altijd bij bol.' },
]
</script>

<template>
  <div>
    <!-- Kop -->
    <section class="mx-auto flex max-w-[1200px] flex-wrap items-center gap-7 px-4 pt-7 pb-10 md:gap-12 md:px-8 md:pt-14 md:pb-[72px]">
      <div class="flex min-w-0 flex-[1_1_460px] flex-col gap-6">
        <p class="text-[13px] font-semibold tracking-[0.14em] text-primary uppercase">
          Onafhankelijke theegids
        </p>
        <h1 class="font-display text-[34px] leading-[1.12] font-semibold tracking-tight [font-variation-settings:'opsz'_72] md:text-[56px] md:leading-[1.08]">
          Alles over muntthee, en wat je er lekker bij gebruikt.
        </h1>
        <p class="max-w-[30em] text-lg text-muted-foreground md:text-[19px]">
          Verse munt, losse blaadjes of een builtje: wij zoeken uit wat het beste past bij hoe jij thee drinkt. Eerlijk, in gewoon Nederlands, met de specificaties en ervaringen van kopers erbij.
        </p>
        <div class="mt-1 flex flex-wrap gap-3">
          <Button as-child size="lg">
            <NuxtLink :to="featured ? articleLink(featured.path) : '/beste/'">
              {{ featured ? featured.title.split(':')[0] : 'Bekijk de beste lijsten' }}
            </NuxtLink>
          </Button>
          <Button as-child size="lg" variant="outline" class="border-[1.5px] border-primary bg-transparent text-primary hover:bg-secondary">
            <NuxtLink to="/muntthee/verse-munt-zetten/">
              Verse munt zetten
            </NuxtLink>
          </Button>
        </div>
      </div>
      <HeroPlate />
    </section>

    <!-- Paden -->
    <section class="mx-auto max-w-[1200px] px-4 pb-11 md:px-8 md:pb-20">
      <div class="mb-6 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <h2 class="font-display text-[26px] font-semibold tracking-tight md:text-[34px]">
          Kies je pad
        </h2>
        <p class="text-muted-foreground">
          Vier manieren om bij de juiste thee of het juiste servies te komen.
        </p>
      </div>
      <ul class="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <li v-for="p in paths" :key="p.to" class="flex">
          <NuxtLink
            :to="p.to"
            class="group flex w-full flex-col gap-2.5 rounded-md border bg-card p-6 transition-[transform,box-shadow] duration-200 ease-snappy hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-14px_rgba(28,43,34,0.45)]"
          >
            <span aria-hidden="true" class="font-display text-[40px] leading-none font-medium text-primary">{{ p.nr }}</span>
            <h3 class="font-display text-[22px] font-semibold">
              {{ p.title }}
            </h3>
            <p class="text-base leading-normal text-muted-foreground">
              {{ p.text }}
            </p>
            <span class="mt-auto pt-2 font-semibold text-primary group-hover:underline group-hover:underline-offset-4">{{ p.cta }} <span aria-hidden="true">→</span></span>
          </NuxtLink>
        </li>
      </ul>
    </section>

    <!-- Nieuwste artikelen -->
    <section v-if="latest.length" class="border-y border-primary-line bg-secondary">
      <div class="mx-auto max-w-[1200px] px-4 py-11 md:px-8 md:py-[72px]">
        <div class="mb-7 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
          <h2 class="font-display text-[26px] font-semibold tracking-tight md:text-[34px]">
            Nieuw en bijgewerkt
          </h2>
          <NuxtLink to="/zoeken/" class="font-semibold text-primary underline decoration-primary-line underline-offset-[3px] hover:decoration-primary">
            Alle artikelen
          </NuxtLink>
        </div>
        <ul class="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <li v-for="article in latest" :key="article.path" class="flex">
            <ArticleCard :article="article" size="lg" class="w-full" />
          </li>
        </ul>
      </div>
    </section>

    <!-- Hoe we werken -->
    <section class="mx-auto flex max-w-[1200px] flex-wrap gap-7 px-4 pt-11 pb-6 md:gap-12 md:px-8 md:pt-20 md:pb-10">
      <div class="flex min-w-0 flex-[1_1_320px] flex-col gap-4">
        <p class="text-[13px] font-semibold tracking-[0.14em] text-primary uppercase">
          Over ons
        </p>
        <h2 class="font-display text-[26px] leading-[1.15] font-semibold tracking-tight md:text-[34px]">
          Eerst de lezer. Pas daarna de links.
        </h2>
        <p class="text-muted-foreground">
          Wij zijn geen theewinkel. Wij helpen je kiezen en verdienen een kleine commissie als je via onze links bij bol koopt. Dat kost jou niets en verandert onze mening niet.
        </p>
        <NuxtLink to="/over-ons/" class="self-start font-semibold text-primary underline decoration-primary-line underline-offset-[3px] hover:decoration-primary">
          Lees hoe we kiezen
        </NuxtLink>
      </div>
      <div class="flex min-w-0 flex-[2_1_520px] flex-wrap gap-5">
        <div v-for="b in promises" :key="b.title" class="flex min-w-0 flex-[1_1_200px] flex-col gap-2 border-t-2 border-primary pt-4">
          <h3 class="font-display text-[21px] font-semibold">
            {{ b.title }}
          </h3>
          <p class="text-base leading-relaxed text-muted-foreground">
            {{ b.text }}
          </p>
        </div>
      </div>
    </section>

    <!-- Gezondheid: op de homepage één keer -->
    <section class="mx-auto max-w-[1200px] px-4 pt-6 pb-14 md:px-8 md:pb-20">
      <div class="flex flex-wrap items-center gap-x-6 gap-y-3 rounded-md border bg-card px-6 py-6 md:px-7">
        <svg aria-hidden="true" class="size-7 shrink-0 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9" /><path d="M12 8v5M12 16.5v.01" /></svg>
        <p class="min-w-0 flex-[1_1_360px] text-base text-muted-foreground">
          <strong class="text-foreground">Over gezondheid.</strong>
          Als we over gezondheid schrijven, noemen we onze bronnen en beloven we nooit genezing. Dit is geen medisch advies. Heb je klachten, gebruik je medicijnen of ben je zwanger? Overleg dan met je huisarts of apotheker.
        </p>
      </div>
    </section>
  </div>
</template>

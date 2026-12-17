<script setup lang="ts">
// Over ons: kort en simpel, "wij" en "de redactie", zonder persoonsnamen en zonder verzonnen auteur.
// De footer en de affiliatemelding linken naar #geld-verdienen.
useSeoMeta({
  title: 'Over muntthee.nl',
  description: 'Wie we zijn, hoe we kiezen en hoe we geld verdienen met links naar bol.com.',
})

// Nog geen contactadres: vul dit in zodra er een is. Dan verschijnt ook de knop.
const contactEmail = ''
</script>

<template>
  <div class="mx-auto max-w-[1200px] px-4 pb-20 md:px-8">
    <Breadcrumbs :items="[{ label: 'Home', to: '/' }]" current="Over ons" />

    <header class="mb-12 flex max-w-[820px] flex-col gap-4 md:mb-14">
      <h1 class="font-display text-[34px] leading-[1.12] font-semibold tracking-tight [font-variation-settings:'opsz'_72] md:text-[52px] md:leading-[1.1]">
        Over muntthee.nl
      </h1>
      <p class="text-lg text-muted-foreground md:text-xl">
        Wij zijn geen theewinkel. Wij helpen je kiezen en vertellen eerlijk hoe we geld verdienen.
      </p>
    </header>

    <section class="mb-12 max-w-[820px] md:mb-14">
      <h2 class="mb-4 font-display text-[26px] leading-tight font-semibold tracking-tight md:text-[30px]">
        Wat je hier vindt
      </h2>
      <p class="mb-3.5">
        Muntthee.nl is een gids over muntthee en alles eromheen: soorten, verse munt zetten, bewaren, en de theepotten, glazen en planten die erbij horen. Per onderwerp zoeken we uit wat past bij hoe jij thee drinkt, en we zeggen er eerlijk bij wat we wel en niet weten.
      </p>
      <p>
        Bij gezondheid noemen we onze bronnen en beloven we niets. Elk artikel heeft een datum van laatste controle.
      </p>
    </section>

    <section id="hoe-we-kiezen" class="mb-12 max-w-[820px] scroll-mt-6 md:mb-14">
      <h2 class="mb-4 font-display text-[26px] leading-tight font-semibold tracking-tight md:text-[30px]">
        Hoe we kiezen
      </h2>
      <p>
        We kiezen op basis van onderzoek: productspecificaties, de gegevens van bol.com en wat kopers over een product schrijven. We proeven en testen niet zelf. Waar dat zo is, staat het in het artikel, in het blok "Zo beoordelen we".
      </p>
    </section>

    <section id="geld-verdienen" class="mb-14 max-w-[820px] scroll-mt-6 md:mb-16">
      <h2 class="mb-4 font-display text-[26px] leading-tight font-semibold tracking-tight md:text-[30px]">
        Hoe we geld verdienen
      </h2>
      <p>
        Veel links op deze site gaan naar bol.com. Koop je daar iets via onze link, dan krijgen wij een kleine commissie. Jij betaalt daardoor niets extra, en het verandert onze mening niet. Zulke links zijn gemarkeerd en staan onder een melding bovenaan elk artikel.
      </p>
    </section>

    <aside class="flex flex-wrap items-center gap-x-10 gap-y-4 rounded-lg border border-primary-line bg-secondary px-6 py-6 md:px-8 md:py-7">
      <div class="min-w-0 flex-[1_1_360px]">
        <h2 class="mb-1.5 font-display text-2xl leading-tight font-semibold">
          Fout gezien of een vraag?
        </h2>
        <p class="text-base text-muted-foreground">
          Laat het ons weten. We lezen alles en passen een artikel aan als je gelijk hebt.
          <template v-if="!contactEmail">
            Mail ons op [e-mailadres].
          </template>
        </p>
      </div>
      <Button v-if="contactEmail" as-child size="lg">
        <a :href="`mailto:${contactEmail}`">Neem contact op</a>
      </Button>
    </aside>
  </div>
</template>

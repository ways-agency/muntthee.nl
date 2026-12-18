<template>
  <TypeOverview
    type="best-of"
    title="Beste lijsten"
    intro="Een kort antwoord, daarna waarom. Per lijst zie je wat we bekeken hebben en voor wie een keuze niet past."
    :how-to="{
      title: 'Zo lees je een lijst',
      items: [
        { title: 'Eerst het antwoord', text: 'Bovenaan staat een korte tabel. Weinig tijd? Dan ben je daarmee klaar.' },
        { title: 'Dan hoe we beoordelen', text: 'Wat we bekeken en wat niet. We proeven niet zelf; we lezen specificaties en ervaringen van kopers.' },
        { title: 'Prijs per datum', text: 'Prijzen zijn een momentopname. De actuele prijs staat altijd bij bol.' },
      ],
    }"
    list-title="Alle beste lijsten"
    :cta="{
      title: 'Liever twee opties naast elkaar?',
      text: 'Bij een vergelijking leggen we twee keuzes naast elkaar en zeggen we voor wie welke past.',
      label: 'Bekijk vergelijkingen',
      to: '/vergelijk/',
    }"
  />
</template>

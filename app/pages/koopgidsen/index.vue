<template>
  <TypeOverview
    type="buyers-guide"
    title="Koopgidsen"
    intro="Waar je op let voordat je koopt, en wat je gerust kunt overslaan. Met de punten die er echt toe doen en hoe we dat weten."
    :how-to="{
      title: 'Zo lees je een koopgids',
      items: [
        { title: 'De kern in vijf punten', text: 'Bovenaan staat in vijf korte punten waar de keuze om draait.' },
        { title: 'Waarom het ertoe doet', text: 'Per punt leggen we uit waarom het telt, met een concreet voorbeeld.' },
        { title: 'Voorbeelden, geen lijst', text: 'Producten in een koopgids zijn voorbeelden bij een punt. De keuzes staan in de beste lijsten.' },
      ],
    }"
    list-title="Alle koopgidsen"
    :cta="{
      title: 'Weet je al wat je zoekt?',
      text: 'In een beste lijst staan de keuzes per soort gebruik, met een kort antwoord bovenaan.',
      label: 'Bekijk beste lijsten',
      to: '/beste/',
    }"
  />
</template>

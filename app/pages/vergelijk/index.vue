<template>
  <TypeOverview
    type="comparison"
    title="Vergelijkingen"
    intro="Twee of drie opties naast elkaar, op een paar punten die er echt toe doen. Met aan het eind een duidelijke keuze per situatie."
    :how-to="{
      title: 'Zo lees je een vergelijking',
      items: [
        { title: 'Eerst de conclusie', text: 'Bovenaan staat wat je in welke situatie kiest. Daarna pas de details.' },
        { title: 'Per punt een uitkomst', text: 'Bij elk punt zeggen we welke optie wint, of dat het gelijk is, en waarom.' },
        { title: 'Voor wie past wat', text: 'Geen winnaar voor iedereen. Wel per optie voor wie die past en voor wie niet.' },
      ],
    }"
    list-title="Alle vergelijkingen"
    :cta="{
      title: 'Liever meteen een keuze?',
      text: 'In een beste lijst staan de keuzes per soort gebruik, met een kort antwoord bovenaan.',
      label: 'Bekijk beste lijsten',
      to: '/beste/',
    }"
  />
</template>

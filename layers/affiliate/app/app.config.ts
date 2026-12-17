// Standaardteksten van de vaste blokken. Een site overschrijft ze in zijn eigen app.config.ts.
export default defineAppConfig({
  affiliate: {
    notice: 'Dit artikel bevat affiliatelinks naar bol.com. Koop je via een link, dan krijgen wij een kleine commissie. Jij betaalt niets extra.',
    /** Link achter de affiliatemelding (leeg = geen link). */
    noticeLink: { label: '', to: '' },
    howWeAssess: {
      looked: 'Productomschrijving, specificaties en wat kopers erover schrijven.',
      notDone: 'We hebben deze producten niet zelf uitgeprobeerd.',
    },
    healthDisclaimer: 'Dit is geen medisch advies. Heb je klachten, gebruik je medicijnen of ben je zwanger? Overleg met je huisarts of apotheker.',
    /** Kop van een artikel. */
    byline: 'Door de redactie',
    researchLabel: 'Op basis van onderzoek',
    /** Melding boven een voorbeeldartikel (frontmatter `example: true`). */
    example: {
      title: 'Voorbeeldartikel.',
      text: 'Dit artikel laat de opbouw van dit paginatype zien. Producten, prijzen, getallen en bronnen zijn placeholders. Haal het weg voordat de site live gaat.',
    },
  },
})

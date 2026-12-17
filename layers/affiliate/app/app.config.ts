// Standaardteksten van de vaste blokken. Een site overschrijft ze in zijn eigen app.config.ts.
export default defineAppConfig({
  affiliate: {
    notice: 'Dit artikel bevat affiliatelinks naar bol.com. Koop je via een link, dan krijgen wij een kleine commissie. Jij betaalt niets extra.',
    howWeAssess: {
      looked: 'Productomschrijving, specificaties en wat kopers erover schrijven.',
      notDone: 'We hebben deze producten niet zelf uitgeprobeerd.',
    },
    healthDisclaimer: 'Dit is geen medisch advies. Heb je klachten, gebruik je medicijnen of ben je zwanger? Overleg met je huisarts of apotheker.',
  },
})

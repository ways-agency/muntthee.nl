<script setup lang="ts">
/**
 * ::steps, een stappenplan. Elke stap is een h3 die met een werkwoord begint, met de uitleg eronder.
 * De nummers worden automatisch toegevoegd.
 *
 *   ::steps
 *   ### Spoel de munt af
 *   Een korte spoeling onder de kraan is genoeg.
 *   ::
 */
</script>

<template>
  <div class="steps my-6">
    <slot />
  </div>
</template>

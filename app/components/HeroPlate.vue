<template>
  <!-- Botanische plaat uit het design: een getekende tak kruizemunt. Alleen decoratie, met een bijschrift. -->
  <figure class="flex w-full max-w-[520px] min-w-0 flex-[1_1_360px] flex-col gap-2.5 rounded-[28px] border bg-card px-5 pt-5 pb-4">
    <div class="rounded-[18px] bg-secondary pt-3">
      <svg viewBox="0 0 400 420" role="img" aria-label="Getekende tak van de kruizemunt" class="block h-auto w-full">
        <defs>
          <g id="mint-leaf">
            <path d="M0 0C18-28 66-34 98 0C66 34 18 28 0 0Z" />
            <path d="M6 0L88 0M28 0L46-13M28 0L46 13M50 0L68-11M50 0L68 11" fill="none" stroke="var(--paper)" stroke-width="2" stroke-linecap="round" opacity=".75" />
          </g>
        </defs>
        <circle cx="200" cy="215" r="150" fill="var(--paper)" opacity=".7" />
        <path d="M200 410C196 330 214 262 200 190C194 140 206 90 212 46" fill="none" stroke="var(--primary)" stroke-width="5" stroke-linecap="round" />
        <use href="#mint-leaf" transform="translate(199 335) rotate(-148) scale(1.05)" fill="var(--primary)" opacity=".85" />
        <use href="#mint-leaf" transform="translate(201 322) rotate(-28) scale(1.05)" fill="var(--primary)" />
        <use href="#mint-leaf" transform="translate(203 255) rotate(-152) scale(.92)" fill="var(--primary)" />
        <use href="#mint-leaf" transform="translate(205 243) rotate(-30) scale(.92)" fill="var(--primary)" opacity=".85" />
        <use href="#mint-leaf" transform="translate(201 178) rotate(-150) scale(.76)" fill="var(--primary)" opacity=".9" />
        <use href="#mint-leaf" transform="translate(203 168) rotate(-34) scale(.76)" fill="var(--primary)" />
        <use href="#mint-leaf" transform="translate(206 108) rotate(-140) scale(.55)" fill="var(--primary)" />
        <use href="#mint-leaf" transform="translate(208 100) rotate(-42) scale(.55)" fill="var(--primary)" opacity=".85" />
        <use href="#mint-leaf" transform="translate(212 48) rotate(-88) scale(.4)" fill="var(--primary)" />
      </svg>
    </div>
    <figcaption class="flex justify-between gap-3 px-1 text-sm text-muted-foreground">
      <span class="font-display italic">Plaat 1 · Mentha spicata</span>
      <span>kruizemunt</span>
    </figcaption>
  </figure>
</template>

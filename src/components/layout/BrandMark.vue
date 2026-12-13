<script setup lang="ts">
// Typographic wordmark. Replaces the old colourful raster logo, which does not fit the new palette.
defineProps<{ inverse?: boolean }>()
</script>

<template>
  <span class="brandmark" :class="{ inverse }">
    <span class="monogram" aria-hidden="true">H</span>
    <span class="word">Work With Happy</span>
  </span>
</template>

<style scoped>
.brandmark { display: inline-flex; align-items: center; gap: 0.7rem; color: var(--ink); }
.monogram {
  display: grid;
  place-items: center;
  width: 2.1rem;
  height: 2.1rem;
  background: var(--ink);
  color: var(--paper);
  font-family: var(--font-display);
  font-size: 1.25rem;
  line-height: 1;
  padding-top: 0.15rem;
  box-shadow: inset 0 -3px 0 var(--mocha);
}
.word { font-family: var(--font-display); font-size: 1.3rem; letter-spacing: -0.01em; white-space: nowrap; }
.inverse { color: var(--paper); }
.inverse .monogram { background: var(--paper); color: var(--ink); box-shadow: inset 0 -3px 0 var(--latte); }
</style>

<script setup lang="ts">
// Illustrative product shot built in CSS: playbook cover + pipeline tracker.
// Decorative only; the real contents are described in text next to it.
</script>

<template>
  <div class="vault-visual" aria-hidden="true">
    <div class="sheet">
      <div class="sheet-tabs"><span class="on">Pipeline</span><span>Contacts</span><span>Follow-ups</span><span>Summary</span></div>
      <div class="sheet-grid">
        <span v-for="n in 24" :key="n" :class="{ mark: [3, 8, 14, 21].includes(n), soft: [6, 11, 17].includes(n) }" />
      </div>
    </div>
    <div class="cover">
      <span class="cover-label">Work With Happy</span>
      <span class="cover-title">B2B Outreach<br /><em>Template Vault</em></span>
      <span class="cover-mods"><i v-for="n in 7" :key="n">{{ String(n).padStart(2, '0') }}</i></span>
    </div>
  </div>
</template>

<style scoped>
.vault-visual { position: relative; aspect-ratio: 5 / 4; max-width: 34rem; width: 100%; }
.sheet {
  position: absolute;
  right: 0;
  top: 8%;
  width: 70%;
  aspect-ratio: 4 / 3;
  background: var(--white);
  border: 1px solid var(--line);
  box-shadow: var(--shadow);
  transform: rotate(3deg);
  padding: 0.9rem;
}
.sheet-tabs { display: flex; gap: 0.35rem; margin-bottom: 0.7rem; }
.sheet-tabs span { font: 500 0.55rem/1 var(--font-sans); padding: 0.3rem 0.45rem; background: var(--paper); color: var(--text-muted); }
.sheet-tabs .on { background: var(--ink); color: var(--paper); }
.sheet-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 3px; }
.sheet-grid span { height: 1.15rem; background: var(--paper); }
.sheet-grid .mark { background: var(--mocha); }
.sheet-grid .soft { background: var(--oat); }
.cover {
  position: absolute;
  left: 0;
  bottom: 0;
  width: 56%;
  aspect-ratio: 3 / 4;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 1.4rem;
  background: var(--ink);
  color: var(--paper);
  box-shadow: 0 2rem 3rem -1.5rem rgba(23, 21, 19, 0.6);
  transform: rotate(-2deg);
  transition: transform 0.8s var(--ease);
}
.vault-visual:hover .cover { transform: rotate(0deg) translateY(-0.25rem); }
.cover-label { font: 600 0.6rem/1 var(--font-sans); letter-spacing: 0.16em; text-transform: uppercase; color: var(--latte); }
.cover-title { font-family: var(--font-display); font-size: clamp(1.3rem, 2.4vw, 1.9rem); line-height: 1.1; }
.cover-title em { color: var(--latte); }
.cover-mods { display: flex; flex-wrap: wrap; gap: 0.3rem; }
.cover-mods i { font: 500 0.55rem/1 var(--font-sans); font-style: normal; padding: 0.3rem 0.35rem; border: 1px solid var(--line-on-dark); }
</style>

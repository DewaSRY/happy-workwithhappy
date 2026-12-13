<script setup lang="ts">
// Closing call to action, used at the bottom of every page.
import type { Intent } from '../../data/site'
import { vReveal } from '../../directives/reveal'
import CtaButton from '../ui/CtaButton.vue'

defineProps<{
  title: string
  accent?: string
  text?: string
  intent: Intent
  label?: string
  secondaryTo?: string
  secondaryLabel?: string
}>()
</script>

<template>
  <section class="section section--dark band" aria-labelledby="band-title">
    <div class="container band-inner">
      <h2 id="band-title" v-reveal class="display">
        {{ title }}{{ accent ? " " : "" }}<span v-if="accent" class="accent">{{ accent }}</span>
      </h2>
      <div v-reveal="120" class="band-side">
        <p v-if="text" class="lede">{{ text }}</p>
        <div class="band-actions">
          <CtaButton :intent="intent" :label="label" variant="light" />
          <CtaButton v-if="secondaryTo" :to="secondaryTo" :label="secondaryLabel" variant="outline-light" />
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.band { position: relative; overflow: hidden; }
.band::before {
  content: '';
  position: absolute;
  inset: auto -10% -60% auto;
  width: 42rem;
  height: 42rem;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(118, 87, 68, 0.35), transparent 65%);
  pointer-events: none;
}
.band-inner {
  position: relative;
  display: grid;
  grid-template-columns: 1.3fr 1fr;
  gap: var(--space-6);
  align-items: end;
}
.band-side { display: grid; gap: var(--space-4); }
.band-actions { display: flex; flex-wrap: wrap; gap: 0.75rem; }
@media (max-width: 56rem) {
  .band-inner { grid-template-columns: 1fr; gap: var(--space-4); }
}
</style>

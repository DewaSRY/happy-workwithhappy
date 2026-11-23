<script setup lang="ts">
import { vReveal } from '../directives/reveal'

defineProps<{
  /** Plain part of the statement. */
  lead: string
  /** Italic, accented ending. */
  accent: string
  tone?: 'cream' | 'blush'
}>()
</script>

<!-- A quiet, full-width pause between sections: one message, lots of room. -->
<template>
  <section class="pause" :class="`tone-${tone ?? 'cream'}`">
    <div class="container">
      <span v-reveal class="pause-line" aria-hidden="true" />
      <p v-reveal="150" class="pause-text">
        {{ lead }} <em>{{ accent }}</em>
      </p>
    </div>
  </section>
</template>

<style scoped>
.pause {
  padding-block: 12rem;
  text-align: center;
}
.tone-cream { background: var(--color-cream); }
.tone-blush { background: var(--color-blush-pink); }

.pause-line {
  display: block;
  width: 0.0625rem;
  height: 4.5rem;
  margin: 0 auto 4rem;
  background: var(--color-dusty-pink);
}
.pause-text {
  max-width: 50rem;
  margin-inline: auto;
  font-family: var(--font-heading);
  font-size: 2.75em;
  line-height: 1.3;
}
.pause-text em {
  display: block;
  font-style: italic;
  color: #9A6A74;
}

@media (max-width: 64rem) {
  .pause { padding-block: 9rem; }
  .pause-text { font-size: 2.25em; }
}
@media (max-width: 40rem) {
  .pause { padding-block: 6.5rem; }
  .pause-line { height: 3rem; margin-bottom: 2.5rem; }
  .pause-text { font-size: 1.65em; }
}
</style>

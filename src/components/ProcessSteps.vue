<script setup lang="ts">
import { steps } from '../data/site'
import { vReveal } from '../directives/reveal'
</script>

<template>
  <section id="process" class="section process">
    <div class="container">
      <div class="process-head">
        <span v-reveal class="eyebrow">How we start</span>
        <h2 v-reveal="100" class="section-title">
          Four easy steps. <em>No stress.</em>
        </h2>
      </div>

      <ol class="steps">
        <li v-for="(step, i) in steps" :key="step.title" v-reveal="i * 120" class="step">
          <span class="step-num">0{{ i + 1 }}</span>
          <h3>{{ step.title }}</h3>
          <p>{{ step.text }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>

<style scoped>
.process { background: var(--color-surface); }
.process-head { max-width: 40rem; margin-bottom: 6rem; }
.process-head .section-title { margin-top: 1.5rem; }

.steps {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 2rem;
  margin: 0;
  padding: 0;
  list-style: none;
  counter-reset: step;
}
.step {
  position: relative;
  padding: 2.75rem 2rem 2.5rem;
  border-top: 0.125rem solid var(--color-dusty-pink);
  background: linear-gradient(to bottom, var(--color-cream), transparent);
  border-radius: 0 0 var(--radius) var(--radius);
}
.step-num {
  display: block;
  font-family: var(--font-heading);
  font-size: 3em;
  font-style: italic;
  line-height: 1;
  color: var(--color-dusty-pink);
}
.step h3 {
  margin-top: 2rem;
  font-size: 1.4em;
}
.step p {
  margin-top: 0.75rem;
  font-size: 0.9em;
  color: var(--color-text-secondary);
}

@media (max-width: 64rem) {
  .steps { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 40rem) {
  .steps { grid-template-columns: 1fr; }
  .step-num { font-size: 2.4em; }
}
</style>

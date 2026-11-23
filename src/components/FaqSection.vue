<script setup lang="ts">
import { faqs } from '../data/site'
import { vReveal } from '../directives/reveal'
</script>

<template>
  <section id="faq" class="section faq">
    <div class="container faq-grid">
      <div>
        <span v-reveal class="eyebrow">Questions</span>
        <h2 v-reveal="100" class="section-title">
          Good to <em>know.</em>
        </h2>
      </div>

      <div class="faq-list">
        <details v-for="(item, i) in faqs" :key="item.q" v-reveal="i * 70" class="faq-item" :open="i === 0">
          <summary>
            <span>{{ item.q }}</span>
            <span class="faq-icon" aria-hidden="true" />
          </summary>
          <p>{{ item.a }}</p>
        </details>
      </div>
    </div>
  </section>
</template>

<style scoped>
.faq { background: var(--color-blush-pink); }
.faq-grid {
  display: grid;
  grid-template-columns: 0.7fr 1.3fr;
  gap: 6rem;
  align-items: start;
}
.faq-grid .section-title { margin-top: 1.5rem; }

.faq-item { border-top: 0.0625rem solid rgba(85, 67, 74, 0.18); }
.faq-item:last-child { border-bottom: 0.0625rem solid rgba(85, 67, 74, 0.18); }
summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  padding: 2rem 0;
  cursor: pointer;
  list-style: none;
  font-family: var(--font-heading);
  font-size: 1.3em;
  line-height: 1.35;
}
summary::-webkit-details-marker { display: none; }
.faq-icon {
  position: relative;
  flex-shrink: 0;
  width: 1rem;
  height: 1rem;
}
.faq-icon::before, .faq-icon::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 0;
  width: 100%;
  height: 0.0625rem;
  background: currentColor;
  transition: transform 0.35s var(--ease);
}
.faq-icon::after { transform: rotate(90deg); }
.faq-item[open] .faq-icon::after { transform: rotate(0deg); }
.faq-item p {
  padding: 0 3rem 2.25rem 0;
  color: var(--color-text-secondary);
  max-width: 40rem;
}

@media (max-width: 48rem) {
  .faq-grid { grid-template-columns: 1fr; gap: 3rem; }
  summary { font-size: 1.15em; }
  .faq-item p { padding-right: 0; }
}
</style>

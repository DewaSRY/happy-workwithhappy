<script setup lang="ts">
import { plans, whatsappLink } from '../data/site'
import { vReveal } from '../directives/reveal'
</script>

<template>
  <section id="work" class="section work">
    <div class="container">
      <div class="work-head">
        <span v-reveal class="eyebrow">Ways to work together</span>
        <h2 v-reveal="100" class="section-title">
          Start small. <em>Grow when you’re ready.</em>
        </h2>
        <p v-reveal="200" class="lede">
          Every business is different, so every price is too. Tell me what you need and
          you’ll get a clear quote within 24 hours. No lock-in.
        </p>
      </div>

      <div class="plans">
        <article
          v-for="(plan, i) in plans"
          :key="plan.name"
          v-reveal="i * 120"
          class="plan"
          :class="{ featured: plan.featured }"
        >
          <span v-if="plan.featured" class="plan-badge">Most popular</span>
          <p class="plan-for">{{ plan.for }}</p>
          <h3>{{ plan.name }}</h3>
          <ul>
            <li v-for="ex in plan.examples" :key="ex">
              <UIcon name="i-lucide-check" />
              {{ ex }}
            </li>
          </ul>
          <a
            :href="whatsappLink(`Hi Happy! I'm interested in '${plan.name}'. Can we talk?`)"
            target="_blank"
            rel="noopener"
            class="btn"
            :class="plan.featured ? 'btn-primary' : 'btn-ghost'"
          >
            Ask for a quote
          </a>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.work-head {
  display: grid;
  justify-items: center;
  text-align: center;
  gap: 1.5rem;
  margin-bottom: 6rem;
}
.work-head .lede { margin-top: 0.25rem; }

.plans {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
  align-items: stretch;
}
.plan {
  position: relative;
  display: flex;
  flex-direction: column;
  padding: 3rem 2.5rem 2.5rem;
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  border: 0.0625rem solid var(--color-border);
}
.plan.featured {
  background: var(--color-dark-mauve);
  color: var(--color-cream);
  border-color: transparent;
}
.plan.featured h3 { color: var(--color-cream); }
.plan.featured .plan-for, .plan.featured li { color: rgba(255, 248, 240, 0.8); }
.plan-badge {
  position: absolute;
  top: 1.25rem;
  right: 1.25rem;
  padding: 0.2rem 0.75rem;
  border-radius: 999rem;
  background: var(--color-dusty-pink);
  color: var(--color-dark-mauve);
  font-size: 0.75em;
  font-weight: 700;
}
.plan-for {
  font-size: 0.75em;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-text-secondary);
}
.plan h3 { margin-top: 0.5rem; font-size: 2em; }
.plan ul {
  display: grid;
  gap: 1rem;
  margin: 2.5rem 0 3rem;
  padding: 0;
  list-style: none;
  flex: 1;
}
.plan li {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  font-size: 0.95em;
  color: var(--color-text-secondary);
}
.plan li :deep(.iconify), .plan li :deep(svg) { color: #C98A93; flex-shrink: 0; }
.plan .btn { justify-content: center; }
.plan.featured .btn-primary:hover { background: var(--color-rose); }

@media (max-width: 64rem) {
  .plans { grid-template-columns: 1fr; max-width: 32rem; margin-inline: auto; }
}
</style>

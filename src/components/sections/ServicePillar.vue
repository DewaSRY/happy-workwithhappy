<script setup lang="ts">
// One service pillar as an editorial row: problem → outcome → scope → CTA. The price is one click away.
import { computed } from 'vue'
import { routes, serviceIntent, type ServiceKey } from '../../data/site'
import { vReveal } from '../../directives/reveal'
import { useI18n } from '../../i18n'
import AppIcon from '../ui/AppIcon.vue'
import CtaButton from '../ui/CtaButton.vue'
import PriceButton from '../ui/PriceButton.vue'

const props = defineProps<{ service: ServiceKey; headingLevel?: 'h2' | 'h3' }>()
const { t } = useI18n()
const subLevel = computed(() => (props.headingLevel === 'h2' ? 'h3' : 'h4'))
const s = computed(() => t.value.services[props.service])
</script>

<template>
  <article v-reveal class="pillar">
    <div class="pillar-head">
      <span class="num pillar-num">{{ s.number }}</span>
      <p class="label pillar-eyebrow">{{ s.eyebrow }}</p>
      <component :is="headingLevel ?? 'h3'" class="h3 pillar-title">
        <NuxtLink :to="routes[service]">{{ s.title }} <span class="accent">{{ s.titleAccent }}</span></NuxtLink>
      </component>
      <p class="pillar-for"><span class="muted">{{ t.common.whoFor }}:</span> {{ s.audience.join(' · ') }}</p>
    </div>

    <div class="pillar-body">
      <div>
        <component :is="subLevel" class="label sub">{{ t.common.problem }}</component>
        <p>{{ s.problems[0] }}</p>
      </div>
      <div>
        <component :is="subLevel" class="label sub">{{ t.common.outcome }}</component>
        <p>{{ s.outcome }}</p>
      </div>
      <div>
        <component :is="subLevel" class="label sub">{{ t.common.included }}</component>
        <ul class="check-list">
          <li v-for="item in s.cardScope" :key="item"><AppIcon name="check" /> <span>{{ item }}</span></li>
        </ul>
      </div>
    </div>

    <div class="pillar-foot">
      <div class="foot-actions">
        <CtaButton :intent="serviceIntent[service]" size="sm" />
        <PriceButton :offer="service" size="sm" />
      </div>
      <NuxtLink :to="routes[service]" class="link-arrow">{{ t.common.learnMore }} <AppIcon name="arrow-right" /></NuxtLink>
    </div>
  </article>
</template>

<style scoped>
.pillar {
  display: grid;
  grid-template-columns: 1fr 1.25fr;
  grid-template-areas: 'head body' 'head foot';
  column-gap: var(--space-6);
  row-gap: var(--space-4);
  padding: clamp(2.5rem, 5vw, 4rem) 0;
  border-top: 1px solid var(--line-strong);
}
.pillar-head { grid-area: head; display: grid; align-content: start; gap: 1rem; }
.pillar-num { font-size: 3.5rem; line-height: 1; }
.pillar-eyebrow { color: var(--mocha); }
.pillar-title a { text-decoration: none; background: linear-gradient(currentColor, currentColor) 0 100% / 0 1px no-repeat; transition: background-size var(--dur) var(--ease); }
.pillar-title a:hover { background-size: 100% 1px; }
.pillar-title { font-size: clamp(1.7rem, 2.6vw, 2.3rem); }
.pillar-for { font-size: var(--fs-small); }
.pillar-body { grid-area: body; display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-4); font-size: 0.95rem; }
.pillar-body > div:last-child { grid-column: 1 / -1; }
.pillar-body .check-list { grid-template-columns: repeat(3, 1fr); gap: 1rem; }
.sub { color: var(--text-muted); margin-bottom: 0.6rem; font-family: var(--font-sans); }
.pillar-foot {
  grid-area: foot;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1.25rem;
  padding-top: var(--space-3);
  border-top: 1px solid var(--line);
}
.foot-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 0.75rem; }
@media (max-width: 60rem) {
  .pillar { grid-template-columns: 1fr; grid-template-areas: 'head' 'body' 'foot'; }
}
@media (max-width: 40rem) {
  .pillar-body { grid-template-columns: 1fr; }
  .pillar-body .check-list { grid-template-columns: 1fr; }
}
</style>

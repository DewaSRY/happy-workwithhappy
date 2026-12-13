<script setup lang="ts">
import type { ServiceKey } from '../data/site'
import { vReveal } from '../directives/reveal'
import { useI18n } from '../i18n'
import CtaButton from '../components/ui/CtaButton.vue'
import SectionHeading from '../components/ui/SectionHeading.vue'
import PageHero from '../components/sections/PageHero.vue'
import ServicePillar from '../components/sections/ServicePillar.vue'
import CtaBand from '../components/sections/CtaBand.vue'

const { t } = useI18n()
const pillars: ServiceKey[] = ['va', 'b2b', 'bahasa']
</script>

<template>
  <PageHero
    :eyebrow="t.servicesPage.eyebrow"
    :title="t.servicesPage.title"
    :accent="t.servicesPage.titleAccent"
    :lede="t.servicesPage.lede"
    :crumbs="[{ label: t.common.home, to: '/' }, { label: t.common.services }]"
  />

  <section class="section section--white">
    <div class="container pillars">
      <ServicePillar v-for="key in pillars" :key="key" :service="key" heading-level="h2" />
    </div>
  </section>

  <section class="section">
    <div class="container">
      <SectionHeading :eyebrow="t.servicesPage.process.eyebrow" :title="t.servicesPage.process.title" :accent="t.servicesPage.process.titleAccent" />
      <ol class="steps">
        <li v-for="(step, i) in t.servicesPage.process.steps" :key="step.title" v-reveal="i * 90">
          <span class="num">0{{ i + 1 }}</span>
          <h3>{{ step.title }}</h3>
          <p>{{ step.text }}</p>
        </li>
      </ol>
      <div v-reveal class="unsure">
        <div>
          <h2 class="h3">{{ t.servicesPage.unsure.title }}</h2>
          <p class="muted">{{ t.servicesPage.unsure.text }}</p>
        </div>
        <CtaButton intent="contact" variant="secondary" />
      </div>
    </div>
  </section>

  <CtaBand :title="t.home.final.title" :accent="t.home.final.titleAccent" :text="t.home.final.text" intent="discovery" :label="t.cta.final" />
</template>

<style scoped>
.pillars { border-bottom: 1px solid var(--line-strong); }
.pillars :deep(.pillar:first-child) { border-top: 0; padding-top: 0; }
.steps { list-style: none; display: grid; grid-template-columns: repeat(3, 1fr); gap: var(--space-4); margin-top: var(--space-5); }
.steps li { display: grid; gap: 0.75rem; align-content: start; padding-top: 1.5rem; border-top: 1px solid var(--ink); }
.steps .num { font-size: 2.25rem; line-height: 1; }
.steps h3 { font-size: 1.5rem; }
.steps p { color: var(--text-muted); }
.unsure {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
  flex-wrap: wrap;
  margin-top: var(--space-6);
  padding: clamp(1.75rem, 4vw, 3rem);
  background: var(--white);
  border: 1px solid var(--line);
}
.unsure > div { display: grid; gap: 0.6rem; max-width: 40rem; }
@media (max-width: 48rem) { .steps { grid-template-columns: 1fr; } }
</style>

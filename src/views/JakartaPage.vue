<script setup lang="ts">
// Jakarta local support. Not a fourth offer: it shows the on-the-ground side of executive support,
// booked through the same packages, for visitors who need a person in Jakarta more than an inbox manager.
import { routes } from '../data/site'
import { vReveal } from '../directives/reveal'
import { useI18n } from '../i18n'
import AppIcon from '../components/ui/AppIcon.vue'
import CtaButton from '../components/ui/CtaButton.vue'
import FaqList from '../components/ui/FaqList.vue'
import HappyNote from '../components/ui/HappyNote.vue'
import PriceButton from '../components/ui/PriceButton.vue'
import SectionHeading from '../components/ui/SectionHeading.vue'
import CtaBand from '../components/sections/CtaBand.vue'
import PageHero from '../components/sections/PageHero.vue'

const { t } = useI18n()
</script>

<template>
  <PageHero
    :eyebrow="t.jakarta.eyebrow"
    :title="t.jakarta.title"
    :accent="t.jakarta.titleAccent"
    :lede="t.jakarta.lede"
    :crumbs="[{ label: t.common.home, to: routes.home }, { label: t.common.services, to: routes.services }, { label: t.jakarta.nav }]"
  >
    <CtaButton intent="discovery" />
    <template #aside><HappyNote v-reveal="120" v-bind="t.notes.jakarta" /></template>
  </PageHero>

  <!-- What happens → what Happy does about it -->
  <section class="section section--white" aria-labelledby="situations-title">
    <div class="container">
      <SectionHeading id="situations-title" :title="t.jakarta.situations.title" :lede="t.jakarta.situations.lede" />
      <ul class="situations">
        <li v-for="item in t.jakarta.situations.items" :key="item.when" v-reveal>
          <h3>{{ item.when }}</h3>
          <p>{{ item.then }}</p>
        </li>
      </ul>
    </div>
  </section>

  <!-- Scope and its limits, side by side -->
  <section class="section" aria-labelledby="scope-title">
    <div class="container scope">
      <div>
        <SectionHeading id="scope-title" :title="t.jakarta.scope.title" />
        <ul class="check-list scope-list">
          <li v-for="item in t.jakarta.scope.items" :key="item"><AppIcon name="check" /> <span>{{ item }}</span></li>
        </ul>
      </div>
      <aside v-reveal="120" class="limits">
        <h2 class="h3">{{ t.jakarta.limits.title }}</h2>
        <p>{{ t.jakarta.limits.text }}</p>
      </aside>
    </div>
  </section>

  <section class="section section--oat" aria-labelledby="booking-title">
    <div class="container booking">
      <SectionHeading id="booking-title" :title="t.jakarta.booking.title" :lede="t.jakarta.booking.text" />
      <div v-reveal="120" class="booking-actions">
        <PriceButton offer="va" />
        <NuxtLink :to="routes.va" class="link-arrow">{{ t.jakarta.booking.link }} <AppIcon name="arrow-right" /></NuxtLink>
      </div>
    </div>
  </section>

  <section class="section section--white" aria-labelledby="faq-title">
    <div class="container faq-grid">
      <SectionHeading id="faq-title" :title="t.jakarta.faqTitle" />
      <FaqList :items="t.jakarta.faq" />
    </div>
  </section>

  <CtaBand :title="t.jakarta.closing.title" :accent="t.jakarta.closing.accent" :text="t.jakarta.closing.text" intent="discovery" :secondary-to="routes.about" :secondary-label="t.home.founder.link" />
</template>

<style scoped>
.situations { list-style: none; margin-top: var(--space-5); border-top: 1px solid var(--line-strong); }
.situations li { display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem var(--space-6); padding: clamp(1.5rem, 3vw, 2.25rem) 0; border-bottom: 1px solid var(--line); }
.situations h3 { font-size: clamp(1.3rem, 2vw, 1.6rem); line-height: 1.25; text-wrap: balance; }
.situations p { color: var(--text-muted); max-width: 36rem; }

.scope { display: grid; grid-template-columns: 1.15fr 0.85fr; gap: var(--space-6); align-items: start; }
.scope-list { margin-top: var(--space-4); }
.limits { display: grid; gap: 1rem; padding: clamp(1.75rem, 4vw, 2.5rem); background: var(--white); border: 1px solid var(--line); }
.limits p { color: var(--text-muted); }

.booking { display: grid; grid-template-columns: 1.3fr auto; gap: var(--space-5); align-items: end; }
.booking-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 1.5rem; }
.faq-grid { display: grid; grid-template-columns: 0.8fr 1.2fr; gap: var(--space-6); }

@media (max-width: 60rem) {
  .scope, .booking, .faq-grid { grid-template-columns: 1fr; }
}
@media (max-width: 48rem) {
  .situations li { grid-template-columns: 1fr; }
}
</style>

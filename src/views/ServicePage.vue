<script setup lang="ts">
// One template for all three service pillars. Content comes from i18n `services[key]`.
import { computed } from 'vue'
import { articlesFor } from '../data/articles'
import { routes, serviceImage, serviceIntent, type ServiceKey } from '../data/site'
import { vReveal } from '../directives/reveal'
import { useI18n } from '../i18n'
import AppIcon from '../components/ui/AppIcon.vue'
import ArticleCard from '../components/ui/ArticleCard.vue'
import CtaButton from '../components/ui/CtaButton.vue'
import FaqList from '../components/ui/FaqList.vue'
import SectionHeading from '../components/ui/SectionHeading.vue'
import CtaBand from '../components/sections/CtaBand.vue'
import MorningTimeline from '../components/sections/MorningTimeline.vue'
import PageHero from '../components/sections/PageHero.vue'

const props = defineProps<{ service: ServiceKey }>()
const { t } = useI18n()

const s = computed(() => t.value.services[props.service])
const intent = computed(() => serviceIntent[props.service])
const related = computed(() => articlesFor(props.service).slice(0, 3))
</script>

<template>
  <PageHero
    :eyebrow="`${s.number} — ${s.eyebrow}`"
    :title="s.title"
    :accent="s.titleAccent"
    :lede="s.summary"
    :crumbs="[{ label: t.common.home, to: routes.home }, { label: t.common.services, to: routes.services }, { label: s.nav }]"
    :image="serviceImage[service]"
    :image-alt="s.photoAlt"
  >
    <CtaButton :intent="intent" />
    <a href="#pricing" class="btn btn--secondary">{{ t.common.pricing }}</a>
  </PageHero>

  <!-- Problem → outcome -->
  <section class="section" aria-labelledby="problem-title">
    <div class="container split">
      <div>
        <span v-reveal class="eyebrow">{{ t.common.problem }}</span>
        <h2 id="problem-title" class="sr-only">{{ t.common.problem }}</h2>
        <ul class="problems">
          <li v-for="(p, i) in s.problems" :key="i" v-reveal="i * 70">
            <span class="num">0{{ i + 1 }}</span>
            <p>{{ p }}</p>
          </li>
        </ul>
        <p v-reveal class="for"><span class="label muted">{{ t.common.whoFor }}</span> {{ s.audience.join(' · ') }}</p>
      </div>
      <aside v-reveal="120" class="outcome">
        <span class="eyebrow">{{ t.common.outcome }}</span>
        <p class="outcome-text">{{ s.outcome }}</p>
      </aside>
    </div>
  </section>

  <!-- Scope -->
  <section class="section section--white" aria-labelledby="scope-title">
    <div class="container">
      <SectionHeading id="scope-title" :eyebrow="t.common.included" :title="s.nav" />
      <ul class="scope">
        <li v-for="(item, i) in s.scope" :key="item.title" v-reveal="i * 60">
          <AppIcon name="check" class="scope-icon" />
          <h3>{{ item.title }}</h3>
          <p>{{ item.text }}</p>
        </li>
      </ul>
    </div>
  </section>

  <MorningTimeline v-if="service === 'va'" />

  <!-- Pricing -->
  <section id="pricing" class="section" aria-labelledby="pricing-title">
    <div class="container">
      <SectionHeading id="pricing-title" :eyebrow="t.common.pricing" :title="s.pricing.title" :lede="s.pricing.note" />
      <div class="plans" :class="`plans--${s.pricing.plans.length}`">
        <article v-for="(plan, i) in s.pricing.plans" :key="plan.name" v-reveal="i * 80" class="plan" :class="{ featured: plan.featured }">
          <h3 class="label plan-name">{{ plan.name }}</h3>
          <p class="plan-price">{{ plan.price }}</p>
          <p class="plan-unit">{{ plan.unit }}</p>
          <p class="plan-detail">{{ plan.detail }}</p>
          <CtaButton :intent="intent" size="sm" :variant="plan.featured ? 'light' : 'secondary'" block />
        </article>
      </div>
      <ul class="terms">
        <li v-for="term in s.pricing.terms" :key="term"><AppIcon name="dot" /> {{ term }}</li>
      </ul>

      <div v-reveal class="upsell">
        <div>
          <span class="eyebrow">{{ s.upsell.eyebrow }}</span>
          <h3 class="h3">{{ s.upsell.title }}</h3>
          <p class="muted">{{ s.upsell.text }}</p>
        </div>
        <NuxtLink v-if="s.upsell.link" :to="routes.vault" class="link-arrow">{{ s.upsell.link }} <AppIcon name="arrow-right" /></NuxtLink>
        <CtaButton v-else :intent="service === 'bahasa' ? 'contact' : intent" variant="secondary" size="sm" />
      </div>
    </div>
  </section>

  <!-- FAQ -->
  <section class="section section--white" aria-labelledby="faq-title">
    <div class="container faq-grid">
      <SectionHeading id="faq-title" :eyebrow="t.common.faq" :title="s.nav" />
      <FaqList :items="s.faq" />
    </div>
  </section>

  <!-- Related insights -->
  <section v-if="related.length" class="section" aria-labelledby="related-title">
    <div class="container">
      <SectionHeading id="related-title" :eyebrow="t.nav.insights" :title="t.home.insights.title" :accent="t.home.insights.titleAccent" />
      <div class="related">
        <ArticleCard v-for="a in related" :key="a.slug" :article="a" />
      </div>
    </div>
  </section>

  <CtaBand :title="s.title" :accent="s.titleAccent" :text="s.summary" :intent="intent" />
</template>

<style scoped>
.split { display: grid; grid-template-columns: 1.15fr 0.85fr; gap: var(--space-6); align-items: start; }
.problems { list-style: none; margin-top: 2rem; border-top: 1px solid var(--line); }
.problems li { display: grid; grid-template-columns: 3.5rem 1fr; gap: 1rem; padding: 1.4rem 0; border-bottom: 1px solid var(--line); font-size: 1.1rem; }
.problems .num { font-size: 1.2rem; }
.for { margin-top: 2rem; display: grid; gap: 0.4rem; font-size: var(--fs-small); }
.outcome { position: sticky; top: calc(var(--header-h) + 2rem); display: grid; gap: 1.25rem; padding: clamp(2rem, 4vw, 3rem); background: var(--ink); color: var(--paper); }
.outcome .eyebrow { color: var(--latte); }
.outcome-text { font-family: var(--font-display); font-size: clamp(1.4rem, 2.2vw, 1.85rem); line-height: 1.3; }

.scope { list-style: none; display: grid; grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr)); gap: 1px; margin-top: var(--space-5); background: var(--line); border: 1px solid var(--line); }
.scope li { display: grid; gap: 0.6rem; align-content: start; padding: 2rem; background: var(--white); }
.scope-icon { font-size: 1.25rem; color: var(--mocha); }
.scope h3 { font-family: var(--font-sans); font-size: 1.05rem; font-weight: 600; letter-spacing: 0; }
.scope p { font-size: var(--fs-small); color: var(--text-muted); }

.plans { display: grid; gap: 1.25rem; margin-top: var(--space-5); }
.plans--3 { grid-template-columns: repeat(3, 1fr); }
.plans--2 { grid-template-columns: repeat(2, minmax(0, 24rem)); }
.plan { display: grid; grid-template-rows: auto auto auto 1fr auto; gap: 0.5rem; padding: 2rem; background: var(--white); border: 1px solid var(--line); }
.plan.featured { background: var(--ink); color: var(--paper); border-color: var(--ink); }
.plan-name { color: var(--mocha); font-family: var(--font-sans); }
.featured .plan-name { color: var(--latte); }
.plan-price { font-family: var(--font-display); font-size: 2.6rem; line-height: 1.1; margin-top: 0.5rem; }
.plan-unit { font-size: var(--fs-small); color: var(--text-muted); }
.featured .plan-unit, .featured .plan-detail { color: var(--text-on-dark-muted); }
.plan-detail { margin: 1rem 0 1.5rem; padding-top: 1rem; border-top: 1px solid var(--line); font-size: 0.95rem; color: var(--text-muted); }
.featured .plan-detail { border-color: var(--line-on-dark); }
.terms { list-style: none; display: flex; flex-wrap: wrap; gap: 0.5rem 1.5rem; margin-top: 1.5rem; font-size: var(--fs-small); color: var(--text-muted); }
.terms li { display: inline-flex; align-items: center; gap: 0.25rem; }
.terms .icon { color: var(--mocha); }
.upsell { display: flex; justify-content: space-between; align-items: end; gap: 2rem; flex-wrap: wrap; margin-top: var(--space-6); padding-top: var(--space-4); border-top: 1px solid var(--ink); }
.upsell > div { display: grid; gap: 0.75rem; max-width: 40rem; }

.faq-grid { display: grid; grid-template-columns: 0.8fr 1.2fr; gap: var(--space-6); }
.related { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.25rem; margin-top: var(--space-5); }

@media (max-width: 60rem) {
  .split, .faq-grid { grid-template-columns: 1fr; }
  .outcome { position: static; }
  .plans--3, .plans--2, .related { grid-template-columns: 1fr; }
}
</style>

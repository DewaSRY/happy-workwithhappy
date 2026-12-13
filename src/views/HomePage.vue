<script setup lang="ts">
import { articles, type Article } from '../data/articles'
import { heroBackground, images, routes, type ServiceKey } from '../data/site'
import { vReveal } from '../directives/reveal'
import { useI18n } from '../i18n'
import AppIcon from '../components/ui/AppIcon.vue'
import ArticleCard from '../components/ui/ArticleCard.vue'
import CtaButton from '../components/ui/CtaButton.vue'
import SectionHeading from '../components/ui/SectionHeading.vue'
import TimeZones from '../components/ui/TimeZones.vue'
import VaultVisual from '../components/ui/VaultVisual.vue'
import CtaBand from '../components/sections/CtaBand.vue'
import ServicePillar from '../components/sections/ServicePillar.vue'

const { t } = useI18n()
const pillars: ServiceKey[] = ['va', 'b2b', 'bahasa']
const featured = [articles[0], articles[2], articles[3]].filter((article): article is Article => Boolean(article))
</script>

<template>
  <!-- 01 Hero -->
  <section class="hero section--dark">
    <picture class="hero-bg" aria-hidden="true">
      <source :srcset="heroBackground.avif" type="image/avif" />
      <img
        :src="heroBackground.jpg"
        :width="heroBackground.width"
        :height="heroBackground.height"
        alt=""
        fetchpriority="high"
        decoding="async"
      />
    </picture>
    <div class="container hero-inner">
      <div class="hero-copy">
        <span class="eyebrow">{{ t.home.hero.eyebrow }}</span>
        <h1 class="display">
          {{ t.home.hero.title }} <span class="accent">{{ t.home.hero.titleAccent }}</span>
        </h1>
        <p class="lede">{{ t.home.hero.text }}</p>
        <div class="hero-actions">
          <CtaButton intent="discovery" :label="t.cta.discoveryShort" variant="light" />
          <CtaButton :to="routes.services" :label="t.cta.explore" variant="outline-light" :icon="false" />
        </div>
      </div>
      <TimeZones :label="t.home.hero.clockLabel" class="hero-zones" />
    </div>
  </section>

  <!-- 02 Introduction -->
  <section class="section intro" aria-labelledby="intro-title">
    <div class="container">
      <span v-reveal class="eyebrow">{{ t.home.intro.eyebrow }}</span>
      <h2 id="intro-title" v-reveal="80" class="h1 intro-statement">
        {{ t.home.intro.statement }} <span class="accent">{{ t.home.intro.statementAccent }}</span>
      </h2>
      <div class="intro-grid">
        <div class="intro-text">
          <p v-for="(p, i) in t.home.intro.paragraphs" :key="i" v-reveal="i * 80">{{ p }}</p>
        </div>
        <ul class="intro-pillars">
          <li v-for="(p, i) in t.home.intro.pillars" :key="p.title" v-reveal="i * 90">
            <span class="num">0{{ i + 1 }}</span>
            <h3>{{ p.title }}</h3>
            <p>{{ p.text }}</p>
          </li>
        </ul>
      </div>
    </div>
  </section>

  <!-- 03 Services -->
  <section id="services" class="section section--white" aria-labelledby="services-title">
    <div class="container">
      <SectionHeading
        id="services-title"
        :eyebrow="t.home.services.eyebrow"
        :title="t.home.services.title"
        :accent="t.home.services.titleAccent"
        :lede="t.home.services.lede"
      />
      <div class="pillars">
        <ServicePillar v-for="key in pillars" :key="key" :service="key" />
      </div>
    </div>
  </section>

  <!-- 04 Why Work With Happy -->
  <section class="section section--dark" aria-labelledby="why-title">
    <div class="container why-grid">
      <SectionHeading id="why-title" :eyebrow="t.home.why.eyebrow" :title="t.home.why.title" :accent="t.home.why.titleAccent" />
      <ol class="why-list">
        <li v-for="(item, i) in t.home.why.items" :key="item.title" v-reveal="i * 70">
          <span class="why-num">0{{ i + 1 }}</span>
          <div>
            <h3>{{ item.title }}</h3>
            <p>{{ item.text }}</p>
          </div>
        </li>
      </ol>
    </div>
  </section>

  <!-- 05 Founder -->
  <section class="section founder" aria-labelledby="founder-title">
    <div class="container founder-grid">
      <figure v-reveal class="photo founder-photo">
        <img
          :src="images.portrait.src"
          :width="images.portrait.width"
          :height="images.portrait.height"
          :alt="t.home.founder.photoAlt"
          loading="lazy"
          decoding="async"
        />
      </figure>
      <div class="founder-copy">
        <span v-reveal class="eyebrow">{{ t.home.founder.eyebrow }}</span>
        <h2 id="founder-title" v-reveal="80" class="h2">{{ t.home.founder.title }}</h2>
        <p v-for="(p, i) in t.home.founder.paragraphs" :key="i" v-reveal="140 + i * 60" class="founder-p">{{ p }}</p>
        <div v-reveal="260" class="signoff">
          <p class="signature">{{ t.home.founder.signature }}</p>
          <p class="label muted">{{ t.home.founder.role }}</p>
        </div>
        <div v-reveal="300" class="founder-actions">
          <CtaButton intent="contact" variant="secondary" />
          <NuxtLink :to="routes.about" class="link-arrow">{{ t.home.founder.link }} <AppIcon name="arrow-right" /></NuxtLink>
        </div>
      </div>
    </div>
  </section>

  <!-- 06 Digital product -->
  <section class="section section--oat" aria-labelledby="vault-title">
    <div class="container vault-grid">
      <div v-reveal class="vault-art"><VaultVisual /></div>
      <div class="vault-copy">
        <SectionHeading id="vault-title" :eyebrow="t.home.vault.eyebrow" :title="t.home.vault.title" :accent="t.home.vault.titleAccent" :lede="t.home.vault.text" />
        <ul v-reveal="120" class="vault-items">
          <li v-for="item in t.vault.inside" :key="item.title">
            <span class="num">{{ item.count }}</span>
            <span>{{ item.title }}</span>
          </li>
        </ul>
        <div v-reveal="180" class="vault-buy">
          <p class="vault-price">
            <span class="price-now">{{ t.vault.price }}</span>
            <s class="price-ref" :aria-label="`${t.vault.referenceLabel} ${t.vault.reference}`">{{ t.vault.reference }}</s>
            <span class="label muted">{{ t.vault.priceLabel }}</span>
          </p>
          <div class="vault-actions">
            <CtaButton intent="vault" />
            <NuxtLink :to="routes.vault" class="link-arrow">{{ t.home.vault.link }} <AppIcon name="arrow-right" /></NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 07 Insights -->
  <section class="section" aria-labelledby="insights-title">
    <div class="container">
      <div class="insights-head">
        <SectionHeading id="insights-title" :eyebrow="t.home.insights.eyebrow" :title="t.home.insights.title" :accent="t.home.insights.titleAccent" :lede="t.home.insights.lede" />
        <NuxtLink :to="routes.insights" class="link-arrow">{{ t.common.viewAll }} <AppIcon name="arrow-right" /></NuxtLink>
      </div>
      <div class="insights-grid">
        <ArticleCard v-for="(a, i) in featured" :key="a.slug" v-reveal="i * 80" :article="a" />
      </div>
    </div>
  </section>

  <!-- 08 Final CTA -->
  <CtaBand
    :title="t.home.final.title"
    :accent="t.home.final.titleAccent"
    :text="t.home.final.text"
    intent="discovery"
    :label="t.cta.final"
  />
</template>

<style scoped>
/* Hero — full-bleed photo under an ink gradient; text stays AA-legible on the left */
.hero {
  position: relative;
  isolation: isolate;
  display: flex;
  align-items: flex-end;
  min-height: min(100svh, 56rem);
  padding: calc(var(--header-h) + 4rem) 0 clamp(3rem, 6vw, 5rem);
  overflow: hidden;
}
.hero-bg { position: absolute; inset: 0; z-index: -2; }
.hero-bg img { width: 100%; height: 100%; object-fit: cover; object-position: 60% 50%; animation: heroIn 1.6s var(--ease) both; }
.hero::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  background:
    linear-gradient(90deg, rgba(23, 21, 19, 0.92) 0%, rgba(23, 21, 19, 0.78) 42%, rgba(23, 21, 19, 0.35) 100%),
    linear-gradient(0deg, rgba(23, 21, 19, 0.85) 0%, transparent 45%),
    linear-gradient(180deg, rgba(23, 21, 19, 0.6) 0%, transparent 25%);
}
.hero-inner { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: var(--space-5); align-items: end; }
.hero-copy { display: grid; gap: 1.75rem; justify-items: start; max-width: 46rem; }
.hero-copy .display { max-width: 15ch; }
.hero-copy .lede { color: var(--text-on-dark); }
.hero-actions { display: flex; flex-wrap: wrap; gap: 0.75rem; }
.hero-zones { width: min(26rem, 100%); }
.hero-zones :deep(.zones-label), .hero-zones :deep(dt) { color: var(--text-on-dark-muted); }
.hero-zones :deep(dl), .hero-zones :deep(.zone + .zone) { border-color: var(--line-on-dark); }
.hero-zones :deep(.home dt) { color: var(--latte); }
.hero-zones :deep(dd) { color: var(--paper); }
@keyframes heroIn { from { opacity: 0; transform: scale(1.05); } to { opacity: 1; transform: none; } }

/* Intro */
.intro { border-top: 1px solid var(--line); }
.intro-statement { margin-top: 1.5rem; max-width: 22ch; }
.intro-grid { display: grid; grid-template-columns: 1fr 1.2fr; gap: var(--space-6); margin-top: var(--space-6); }
.intro-text { display: grid; gap: 1.25rem; font-size: 1.05rem; color: var(--text-muted); }
.intro-pillars { list-style: none; display: grid; grid-template-columns: repeat(3, 1fr); gap: var(--space-4); }
.intro-pillars li { display: grid; gap: 0.6rem; align-content: start; padding-top: 1.25rem; border-top: 1px solid var(--ink); }
.intro-pillars h3 { font-size: 1.5rem; }
.intro-pillars p { font-size: var(--fs-small); color: var(--text-muted); }

/* Services */
.pillars { margin-top: var(--space-6); border-bottom: 1px solid var(--line-strong); }
.pillars :deep(.pillar:first-child) { border-top-color: var(--ink); }

/* Why */
.why-grid { display: grid; grid-template-columns: 0.8fr 1.2fr; gap: var(--space-6); }
.why-list { list-style: none; border-top: 1px solid var(--line-on-dark); }
.why-list li { display: grid; grid-template-columns: 4rem 1fr; gap: 1rem; padding: 1.75rem 0; border-bottom: 1px solid var(--line-on-dark); }
.why-num { font-family: var(--font-display); font-size: 1.25rem; color: var(--latte); }
.why-list h3 { font-size: 1.45rem; margin-bottom: 0.4rem; }
.why-list p { color: var(--text-on-dark-muted); }

/* Founder */
.founder-grid { display: grid; grid-template-columns: 0.85fr 1.15fr; gap: clamp(2.5rem, 7vw, 7rem); align-items: center; }
.founder-photo { margin: 0; aspect-ratio: 4 / 5; }
.founder-copy { display: grid; gap: 1.4rem; justify-items: start; max-width: 36rem; }
.founder-p { font-size: 1.08rem; color: var(--text-muted); }
.founder-p:first-of-type { color: var(--ink); font-size: 1.2rem; }
.signoff { margin-top: 0.5rem; }
.signature { font-family: var(--font-display); font-style: italic; font-size: 1.8rem; color: var(--espresso); }
.founder-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 1.5rem; margin-top: 0.5rem; }

/* Vault */
.vault-grid { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(2.5rem, 6vw, 6rem); align-items: center; }
.vault-copy { display: grid; gap: 2rem; }
.vault-items { list-style: none; display: grid; border-top: 1px solid var(--line-strong); }
.vault-items li { display: flex; align-items: baseline; gap: 1rem; padding: 0.9rem 0; border-bottom: 1px solid var(--line-strong); }
.vault-items .num { font-size: 1.6rem; min-width: 1.5rem; }
.vault-buy { display: grid; gap: 1.25rem; }
.vault-price { display: flex; align-items: baseline; gap: 0.9rem; }
.price-now { font-family: var(--font-display); font-size: 2.75rem; line-height: 1; }
.price-ref { color: var(--text-muted); font-size: 1.1rem; }
.vault-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 1.5rem; }

/* Insights */
.insights-head { display: flex; justify-content: space-between; align-items: end; gap: 2rem; flex-wrap: wrap; }
.insights-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.25rem; margin-top: var(--space-5); }

@media (max-width: 64rem) {
  .intro-grid, .why-grid { grid-template-columns: 1fr; }
  .insights-grid { grid-template-columns: 1fr 1fr; }
}
@media (max-width: 52rem) {
  .founder-grid, .vault-grid { grid-template-columns: 1fr; }
  .hero-inner { grid-template-columns: minmax(0, 1fr); }
  .hero-zones { width: 100%; }
  .hero::before { background: linear-gradient(0deg, rgba(23, 21, 19, 0.94) 0%, rgba(23, 21, 19, 0.8) 55%, rgba(23, 21, 19, 0.55) 100%); }
  .founder-photo { max-width: 26rem; }
}
@media (max-width: 40rem) {
  .intro-pillars, .insights-grid { grid-template-columns: 1fr; }
  .why-list li { grid-template-columns: 2.75rem 1fr; }
}
</style>

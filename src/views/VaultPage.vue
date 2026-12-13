<script setup lang="ts">
import { routes } from '../data/site'
import { useCta } from '../composables/useCta'
import { vReveal } from '../directives/reveal'
import { useI18n } from '../i18n'
import AppIcon from '../components/ui/AppIcon.vue'
import CtaButton from '../components/ui/CtaButton.vue'
import FaqList from '../components/ui/FaqList.vue'
import SectionHeading from '../components/ui/SectionHeading.vue'
import VaultVisual from '../components/ui/VaultVisual.vue'
import CtaBand from '../components/sections/CtaBand.vue'

const { t } = useI18n()
const { hasCheckout } = useCta()
</script>

<template>
  <section class="vault-hero">
    <div class="container hero-grid">
      <div class="hero-copy">
        <nav class="crumbs" aria-label="Breadcrumb">
          <ol>
            <li><NuxtLink :to="routes.home">{{ t.common.home }}</NuxtLink></li>
            <li><NuxtLink :to="routes.insights">{{ t.common.resources }}</NuxtLink></li>
            <li><span aria-current="page">{{ t.nav.vault }}</span></li>
          </ol>
        </nav>
        <span class="eyebrow">{{ t.vault.eyebrow }}</span>
        <h1 class="h1">{{ t.vault.title }} <span class="accent">{{ t.vault.titleAccent }}</span></h1>
        <p class="lede">{{ t.vault.lede }}</p>
      </div>
      <div class="hero-art"><VaultVisual /></div>
    </div>
  </section>

  <section class="section section--white" aria-labelledby="inside-title">
    <div class="container buy-grid">
      <div>
        <SectionHeading id="inside-title" :eyebrow="t.vault.insideTitle" :title="t.home.vault.title" :accent="t.home.vault.titleAccent" />
        <ul class="inside">
          <li v-for="(item, i) in t.vault.inside" :key="item.title" v-reveal="i * 80">
            <span class="inside-count">{{ item.count }}</span>
            <div>
              <h3>{{ item.title }}</h3>
              <p>{{ item.text }}</p>
            </div>
            <span class="label format">{{ item.format }}</span>
          </li>
        </ul>

        <div class="cols">
          <div v-reveal>
            <h2 class="label col-title">{{ t.vault.audienceTitle }}</h2>
            <ul class="check-list">
              <li v-for="a in t.vault.audience" :key="a"><AppIcon name="check" /> <span>{{ a }}</span></li>
            </ul>
          </div>
          <div v-reveal="100">
            <h2 class="label col-title">{{ t.vault.valueTitle }}</h2>
            <ul class="check-list">
              <li v-for="v in t.vault.value" :key="v"><AppIcon name="check" /> <span>{{ v }}</span></li>
            </ul>
          </div>
        </div>
      </div>

      <aside class="buy" aria-label="Purchase">
        <p class="label buy-label">{{ t.vault.priceLabel }}</p>
        <p class="buy-price">
          <span>{{ t.vault.price }}</span>
          <s :aria-label="`${t.vault.referenceLabel} ${t.vault.reference}`">{{ t.vault.reference }}</s>
        </p>
        <p class="buy-note">{{ t.vault.priceNote }}</p>
        <CtaButton intent="vault" variant="light" block />
        <p v-if="!hasCheckout" class="buy-note">{{ t.vault.manualNote }}</p>
        <hr />
        <p class="label buy-label">{{ t.vault.upsell.eyebrow }}</p>
        <p class="buy-upsell-title">{{ t.vault.upsell.title }}</p>
        <p class="buy-note">{{ t.vault.upsell.text }}</p>
      </aside>
    </div>
  </section>

  <section class="section" aria-labelledby="vault-faq">
    <div class="container faq-grid">
      <SectionHeading id="vault-faq" :eyebrow="t.common.faq" :title="t.nav.vault" />
      <FaqList :items="t.vault.faq" />
    </div>
  </section>

  <CtaBand
    :title="t.services.b2b.upsell.eyebrow"
    :text="t.services.b2b.summary"
    intent="marketEntry"
    :secondary-to="routes.b2b"
    :secondary-label="t.services.b2b.nav"
  />
</template>

<style scoped>
.vault-hero { padding: calc(var(--header-h) + clamp(3rem, 6vw, 5rem)) 0 clamp(3.5rem, 7vw, 6rem); background: var(--oat); }
.hero-grid { display: grid; grid-template-columns: 1.1fr 0.9fr; gap: var(--space-6); align-items: center; }
.hero-copy { display: grid; gap: 1.5rem; justify-items: start; }
.hero-art { display: flex; justify-content: center; }
.crumbs ol { display: flex; flex-wrap: wrap; gap: 0.5rem; list-style: none; font-size: var(--fs-small); color: var(--text-muted); }
.crumbs li + li::before { content: '/'; margin-right: 0.5rem; }
.crumbs a { text-decoration: none; }
.crumbs a:hover { color: var(--ink); text-decoration: underline; }

.buy-grid { display: grid; grid-template-columns: 1.4fr 0.6fr; gap: var(--space-6); align-items: start; }
.inside { list-style: none; margin-top: var(--space-5); border-top: 1px solid var(--ink); }
.inside li { display: grid; grid-template-columns: 4.5rem 1fr auto; gap: 1.25rem; align-items: start; padding: 1.75rem 0; border-bottom: 1px solid var(--line); }
.inside-count { font-family: var(--font-display); font-size: 3.25rem; line-height: 0.9; color: var(--mocha); }
.inside h3 { font-size: 1.45rem; margin-bottom: 0.4rem; }
.inside p { color: var(--text-muted); }
.format { color: var(--text-muted); white-space: nowrap; }
.cols { display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-4); margin-top: var(--space-5); }
.col-title { margin-bottom: 1rem; font-family: var(--font-sans); color: var(--mocha); }

.buy { position: sticky; top: calc(var(--header-h) + 2rem); display: grid; gap: 0.9rem; padding: 2rem; background: var(--ink); color: var(--paper); }
.buy-label { color: var(--latte); }
.buy-price { display: flex; align-items: baseline; gap: 0.75rem; }
.buy-price span { font-family: var(--font-display); font-size: 3.5rem; line-height: 1; }
.buy-price s { color: var(--text-on-dark-muted); font-size: 1.2rem; }
.buy-note { font-size: var(--fs-small); color: var(--text-on-dark-muted); }
.buy hr { border: 0; border-top: 1px solid var(--line-on-dark); margin: 0.75rem 0; }
.buy-upsell-title { font-family: var(--font-display); font-size: 1.35rem; }

.faq-grid { display: grid; grid-template-columns: 0.8fr 1.2fr; gap: var(--space-6); }
@media (max-width: 60rem) {
  .hero-grid, .buy-grid, .faq-grid { grid-template-columns: 1fr; }
  .buy { position: static; }
}
@media (max-width: 40rem) {
  .cols { grid-template-columns: 1fr; }
  .inside li { grid-template-columns: 3.25rem 1fr; }
  .format { grid-column: 2; }
}
</style>

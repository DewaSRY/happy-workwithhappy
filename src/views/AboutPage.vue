<script setup lang="ts">
import { aboutPhotos, routes } from '../data/site'
import { vReveal } from '../directives/reveal'
import { useI18n } from '../i18n'
import SectionHeading from '../components/ui/SectionHeading.vue'
import CtaButton from '../components/ui/CtaButton.vue'
import PageHero from '../components/sections/PageHero.vue'
import CtaBand from '../components/sections/CtaBand.vue'

const { t } = useI18n()
</script>

<template>
  <PageHero
    :eyebrow="t.about.eyebrow"
    :title="t.about.title"
    :accent="t.about.titleAccent"
    :lede="t.about.lede"
    :crumbs="[{ label: t.common.home, to: routes.home }, { label: t.nav.about }]"
    stage
  >
    <CtaButton intent="contact" />
    <template #aside>
      <img
        class="hero-happy cutout"
        :src="aboutPhotos.front.src"
        :width="aboutPhotos.front.width"
        :height="aboutPhotos.front.height"
        :alt="t.about.photoAlt"
        fetchpriority="high"
      />
    </template>
  </PageHero>

  <section class="section" aria-labelledby="story-title">
    <div class="container story">
      <div>
        <span v-reveal class="eyebrow">{{ t.about.story.eyebrow }}</span>
        <h2 id="story-title" class="sr-only">{{ t.about.story.eyebrow }}</h2>
        <div class="story-text">
          <p v-for="(p, i) in t.about.story.paragraphs" :key="i" v-reveal="i * 80">{{ p }}</p>
        </div>
        <p v-reveal class="signature">Happy Gultom</p>
      </div>
      <aside v-reveal="120" class="facts">
        <h2 class="label facts-title">{{ t.about.facts.title }}</h2>
        <dl>
          <div v-for="f in t.about.facts.items" :key="f.label">
            <dt>{{ f.label }}</dt>
            <dd>{{ f.value }}</dd>
          </div>
        </dl>
      </aside>
    </div>
  </section>

  <section class="section values-section" aria-labelledby="values-title">
    <div class="container values-grid">
      <div class="values-copy">
        <SectionHeading id="values-title" :eyebrow="t.about.values.eyebrow" :title="t.about.values.title" :accent="t.about.values.titleAccent" />
        <ol class="values">
          <li v-for="(v, i) in t.about.values.items" :key="v.title" v-reveal="i * 80">
            <span class="num">0{{ i + 1 }}</span>
            <div>
              <h3>{{ v.title }}</h3>
              <p>{{ v.text }}</p>
            </div>
          </li>
        </ol>
      </div>
      <!-- Happy looks up and to the left, toward the promises -->
      <div class="values-stage">
        <img
          class="cutout"
          :src="aboutPhotos.lookUp.src"
          :width="aboutPhotos.lookUp.width"
          :height="aboutPhotos.lookUp.height"
          :alt="t.about.values.photoAlt"
          loading="lazy"
          decoding="async"
        />
      </div>
    </div>
  </section>

  <CtaBand :title="t.home.final.title" :accent="t.home.final.titleAccent" :text="t.home.final.text" intent="discovery" :label="t.cta.final" :secondary-to="routes.services" :secondary-label="t.cta.explore" />
</template>

<style scoped>
.hero-happy { width: auto; height: clamp(24rem, 46vw, 37rem); }
.story { display: grid; grid-template-columns: 1.3fr 0.7fr; gap: var(--space-6); align-items: start; }
.story-text { display: grid; gap: 1.5rem; margin-top: 2rem; font-size: 1.15rem; line-height: 1.75; max-width: 40rem; }
.story-text p:first-child { font-family: var(--font-display); font-size: clamp(1.5rem, 2.4vw, 2rem); line-height: 1.3; }
.signature { margin-top: 2rem; font-family: var(--font-display); font-style: italic; font-size: 2rem; color: var(--espresso); }
.facts { position: sticky; top: calc(var(--header-h) + 2rem); padding: 2rem; background: var(--white); border: 1px solid var(--line); }
.facts-title { color: var(--mocha); font-family: var(--font-sans); margin-bottom: 1rem; }
.facts dl { margin: 0; }
.facts dl > div { padding: 1rem 0; border-top: 1px solid var(--line); }
.facts dt { font-size: var(--fs-label); letter-spacing: 0.1em; text-transform: uppercase; color: var(--text-muted); }
.facts dd { margin: 0.25rem 0 0; font-weight: 500; }
.values-grid { display: grid; grid-template-columns: 1.2fr 0.8fr; gap: var(--space-6); align-items: end; }
/* Happy stands on the section's bottom edge */
.values-section { padding-bottom: 0; background: var(--milk); border-top: 1px solid var(--line); }
.values-copy { padding-bottom: var(--section); }
.values-stage { display: grid; justify-items: center; }
.values-stage img { width: auto; height: clamp(24rem, 42vw, 34rem); }
.values { list-style: none; margin-top: var(--space-4); border-top: 1px solid var(--ink); }
.values li { display: grid; grid-template-columns: 3.5rem 1fr; gap: 1rem; padding: 1.5rem 0; border-bottom: 1px solid var(--line); }
.values .num { font-size: 1.3rem; }
.values h3 { font-size: 1.5rem; margin-bottom: 0.3rem; }
.values p { color: var(--text-muted); }
@media (max-width: 56rem) {
  .story, .values-grid { grid-template-columns: 1fr; }
  .facts { position: static; }
  .values-copy { padding-bottom: 0; }
}
</style>

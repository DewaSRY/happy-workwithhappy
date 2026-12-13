<script setup lang="ts">
// "Your morning, already handled" — an example day shown in Jakarta and European time.
import { useI18n } from '../../i18n'
import { vReveal } from '../../directives/reveal'
import SectionHeading from '../ui/SectionHeading.vue'

const { t } = useI18n()
</script>

<template>
  <section class="section section--white">
    <div class="container grid">
      <SectionHeading :eyebrow="t.vaMorning.eyebrow" :title="t.vaMorning.title" :accent="t.vaMorning.titleAccent" :lede="t.vaMorning.lede" />
      <ol class="timeline">
        <li v-for="(item, i) in t.vaMorning.timeline" :key="item.wib" v-reveal="i * 70" class="row">
          <div class="times">
            <span class="time"><b>{{ item.wib }}</b> {{ t.vaMorning.timeSub }}</span>
            <span class="time away">{{ item.away }} {{ t.vaMorning.awaySub }}</span>
          </div>
          <div>
            <h3>{{ item.task }}</h3>
            <p>{{ item.detail }}</p>
          </div>
        </li>
      </ol>
    </div>
  </section>
</template>

<style scoped>
.grid { display: grid; grid-template-columns: 0.9fr 1.1fr; gap: var(--space-6); align-items: start; }
.timeline { list-style: none; border-top: 1px solid var(--line); }
.row { display: grid; grid-template-columns: 9rem 1fr; gap: 1.5rem; padding: 1.5rem 0; border-bottom: 1px solid var(--line); }
.times { display: grid; gap: 0.2rem; }
.time { font-size: var(--fs-small); color: var(--text-muted); }
.time b { font-family: var(--font-display); font-weight: 400; font-size: 1.5rem; color: var(--ink); margin-right: 0.3rem; }
.away { font-size: 0.8rem; color: var(--mocha); }
h3 { font-family: var(--font-sans); font-size: 1rem; font-weight: 600; letter-spacing: 0; }
p { color: var(--text-muted); font-size: 0.95rem; }
@media (max-width: 56rem) {
  .grid { grid-template-columns: 1fr; }
  .row { grid-template-columns: 7rem 1fr; gap: 1rem; }
}
</style>

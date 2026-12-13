<script setup lang="ts">
// The price reveal. Mounted once in App.vue and opened by any PriceButton.
// wait → roll: the figure fills a dark stage and its digits roll in.
// rest: the figure steps back to its place and Happy takes the stage with the call button.
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue'
import { planNote, usePriceReveal } from '../../composables/usePriceReveal'
import { contact, images, phoneLink } from '../../data/site'
import { useI18n } from '../../i18n'
import AppIcon from '../ui/AppIcon.vue'
import CtaButton from '../ui/CtaButton.vue'
import RollingFigure from '../ui/RollingFigure.vue'

const { t } = useI18n()
const { current, plans, intentFor } = usePriceReveal()
const route = useRoute()

const dialog = ref<HTMLDialogElement>()
const amount = ref<HTMLElement>()
const phase = ref<'wait' | 'roll' | 'rest'>('rest')
const stage = ref<Record<string, string>>({})
let timers: ReturnType<typeof setTimeout>[] = []

const plan = computed(() => (current.value ? plans.value[current.value.plan] : undefined))
const invite = computed(() => (current.value ? t.value.price.invite[current.value.offer] : undefined))
const figure = computed(() => plan.value?.figure ?? plan.value?.price ?? '')
const note = computed(() => (plan.value ? planNote(plan.value) : ''))
const footnote = computed(() => {
  if (current.value?.offer === 'vault') return `${t.value.vault.priceLabel}. ${t.value.vault.referenceLabel} ${t.value.vault.reference}.`
  return plan.value?.price.includes('$') ? t.value.price.currency : ''
})

function clearTimers() {
  timers.forEach(clearTimeout)
  timers = []
}
function settle() {
  clearTimers()
  phase.value = 'rest'
}

watch(current, async (now, before) => {
  // Switching plans inside the open dialog only rolls the digits.
  if (!now || before) return
  clearTimers()
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  phase.value = calm ? 'rest' : 'wait'
  await nextTick()
  const el = dialog.value
  const fig = amount.value
  if (!el || !fig) return
  el.showModal()
  el.scrollTop = 0

  // Offsets, not getBoundingClientRect: the dialog is itself mid-transform while it opens.
  const { clientWidth: w, clientHeight: h } = el
  const scale = Math.min((w * 0.82) / fig.offsetWidth, (h * 0.5) / fig.offsetHeight, 3.4)
  stage.value = {
    '--from-x': `${now.x - el.offsetLeft}px`,
    '--from-y': `${now.y - el.offsetTop}px`,
    '--stage-x': `${w / 2 - (fig.offsetLeft + fig.offsetWidth / 2)}px`,
    '--stage-y': `${h / 2 - (fig.offsetTop + fig.offsetHeight / 2)}px`,
    '--stage-scale': `${scale}`,
  }
  if (calm) return
  timers = [setTimeout(() => (phase.value = 'roll'), 250), setTimeout(settle, 2350)]
})

watch(() => route.fullPath, () => dialog.value?.close())
onBeforeUnmount(clearTimers)

function onClick(e: MouseEvent) {
  if (e.target === dialog.value) dialog.value?.close()
  else if (phase.value !== 'rest') settle()
}
function onClose() {
  clearTimers()
  current.value = null
}
</script>

<template>
  <dialog
    ref="dialog"
    class="price-dialog"
    :class="{ 'is-stage': phase !== 'rest', 'is-waiting': phase === 'wait' }"
    :style="stage"
    aria-labelledby="price-dialog-title"
    @click="onClick"
    @keydown.tab="settle"
    @close="onClose"
  >
    <div v-if="current && plan && invite" class="layout">
      <div class="portrait">
        <img :src="images.hero.src" :width="images.hero.width" :height="images.hero.height" :alt="t.home.hero.photoAlt" />
      </div>

      <div class="content">
        <div v-if="plans.length > 1" class="tabs after" role="group" :aria-label="t.price.choose">
          <button
            v-for="(p, i) in plans"
            :key="p.name"
            type="button"
            :aria-pressed="i === current.plan"
            @click="current = { ...current, plan: i }"
          >
            {{ p.name }}
          </button>
        </div>
        <p v-else class="tabs single after">{{ plan.name }}</p>

        <div ref="amount" class="amount">
          <RollingFigure :value="figure" :rolled="phase !== 'wait'" />
          <p class="note" aria-hidden="true">{{ note }}</p>
          <p class="sr-only" aria-live="polite">{{ plan.name }}: {{ figure }}, {{ note }}</p>
        </div>
        <p v-if="footnote" class="footnote after">{{ footnote }}</p>

        <div class="invite after">
          <h2 id="price-dialog-title" class="h2">{{ invite.title }}</h2>
          <p class="invite-text">{{ invite.text }}</p>
          <CtaButton :intent="intentFor(current.offer)" :plan="current.offer === 'vault' ? undefined : plan.name" variant="light" block />
          <a class="phone" :href="phoneLink"><AppIcon name="phone" /> {{ t.price.orCall }} {{ contact.whatsappDisplay }}</a>
        </div>
      </div>

      <button type="button" class="close" :aria-label="t.price.close" @click.stop="dialog?.close()">
        <AppIcon name="x" size="20" />
      </button>
    </div>
  </dialog>
</template>

<style scoped>
.price-dialog {
  position: fixed;
  inset: 0;
  width: min(62rem, 100vw - 3rem);
  height: min(42rem, 100dvh - 3rem);
  max-width: none;
  max-height: none;
  margin: auto;
  padding: 0;
  border: 0;
  border-radius: var(--radius);
  overflow: hidden auto;
  background: var(--ink);
  color: var(--paper);
  opacity: 0;
  transform: scale(0.96);
  transform-origin: var(--from-x, 50%) var(--from-y, 50%);
  transition: opacity 0.25s var(--ease), transform 0.25s var(--ease), overlay 0.25s allow-discrete, display 0.25s allow-discrete;
}
.price-dialog[open] { opacity: 1; transform: none; transition-duration: 0.6s; }
.price-dialog::backdrop { background: var(--ink); opacity: 0; transition: opacity 0.35s var(--ease), overlay 0.35s allow-discrete, display 0.35s allow-discrete; }
.price-dialog[open]::backdrop { opacity: 0.72; }
@starting-style {
  .price-dialog[open] { opacity: 0; transform: scale(0.7); }
  .price-dialog[open]::backdrop { opacity: 0; }
}

.layout { display: grid; grid-template-columns: 0.8fr 1fr; min-height: 100%; }
.portrait { overflow: hidden; clip-path: inset(0); transition: clip-path 1.1s var(--ease); }
.portrait img { width: 100%; height: 100%; object-fit: cover; object-position: 56% 30%; transition: transform 1.6s var(--ease); }
.content { display: flex; flex-direction: column; align-items: flex-start; padding: clamp(1.5rem, 4vw, 3rem); }

.tabs { display: flex; flex-wrap: wrap; gap: 0.25rem 1.25rem; margin-bottom: var(--space-3); padding-right: 3rem; font-size: var(--fs-small); }
.tabs button { padding: 0.5rem 0; border-bottom: 1px solid transparent; color: var(--text-on-dark-muted); cursor: pointer; transition: color var(--dur) var(--ease), border-color var(--dur) var(--ease); }
.tabs button:hover { color: var(--paper); }
.tabs button[aria-pressed='true'] { color: var(--paper); border-color: var(--latte); }
.single { padding-block: 0.5rem; color: var(--text-on-dark-muted); }

.amount { width: fit-content; font-size: 3.25rem; line-height: 1; transition: transform 1.1s var(--ease), opacity 0.5s var(--ease), filter 0.7s var(--ease); }
.note { margin-top: 0.6rem; font-size: 0.95rem; line-height: 1.4; color: var(--text-on-dark-muted); }
.note::first-letter { text-transform: uppercase; }
.footnote { font-size: var(--fs-small); color: var(--text-on-dark-muted); }

.invite { display: grid; gap: 1rem; width: 100%; margin-top: auto; padding-top: var(--space-4); }
.invite-text { margin-bottom: 0.5rem; color: var(--text-on-dark); }
.phone { display: inline-flex; align-items: center; justify-content: center; gap: 0.5rem; min-height: 2.75rem; font-size: var(--fs-small); text-underline-offset: 0.25em; }
.phone:hover { text-decoration: underline; }
.price-dialog :focus-visible { outline-color: var(--latte); }

.close { position: absolute; top: 1rem; right: 1rem; display: grid; place-items: center; width: 2.75rem; height: 2.75rem; border-radius: var(--radius-sm); background: var(--ink); cursor: pointer; transition: background-color var(--dur) var(--ease); }
.close:hover { background: var(--charcoal); }

.after { transition: opacity 0.7s var(--ease) 0.25s, transform 0.9s var(--ease) 0.25s; }
.invite.after { transition-delay: 0.4s; }
.footnote.after { transition-delay: 0.7s; }

/* On stage: only the figure. Entering is instant; leaving uses the transitions above. */
.is-stage { overflow: hidden; }
.is-stage .amount { transform: translate(var(--stage-x), var(--stage-y)) scale(var(--stage-scale)); transition: opacity 0.5s var(--ease), filter 0.7s var(--ease); }
.is-waiting .amount { opacity: 0; filter: blur(8px); transition: none; }
.is-stage .after { opacity: 0; transform: translateY(1rem); pointer-events: none; transition: none; }
.is-stage .portrait { clip-path: inset(0 100% 0 0); transition: none; }
.is-stage .portrait img { transform: scale(1.12); transition: none; }

@media (max-width: 48rem) {
  .price-dialog { width: 100vw; height: 100dvh; border-radius: 0; }
  .layout { grid-template-columns: 1fr; grid-template-rows: minmax(11rem, 34dvh) 1fr; }
  .portrait { position: static; }
  .portrait img { height: 34dvh; min-height: 11rem; object-position: 50% 32%; }
  .tabs { margin-bottom: var(--space-2); padding-right: 0; }
  .invite { padding-top: var(--space-3); gap: 0.75rem; }
}
/* Short phones: give up photo and supporting text so the call button stays in view */
@media (max-width: 48rem) and (max-height: 48rem) {
  .layout { grid-template-rows: minmax(6rem, 22dvh) 1fr; }
  .portrait img { height: 22dvh; min-height: 6rem; object-position: 50% 26%; }
  .content { padding-block: 1rem; }
  .tabs { margin-bottom: var(--space-1); }
  .invite { padding-top: var(--space-2); }
  .invite .h2 { font-size: 1.6rem; }
  .invite-text { display: none; }
}
@media (prefers-reduced-motion: reduce) {
  .price-dialog, .price-dialog * { transition: none !important; }
}
</style>

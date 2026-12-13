<script setup lang="ts">
// A large figure whose digits roll into place, e.g. "$1,050", "From $10", "72 hours".
// Text without digits ("Custom") is shown as it is. Decorative: the parent provides
// the accessible text.
import { computed } from 'vue'

const props = defineProps<{ value: string; rolled: boolean }>()

const PLACES = 5

const parts = computed(() => {
  const match = props.value.match(/^(\D*)(\d[\d.,]*)(.*)$/)
  if (!match) return null
  const lead = match[1]!.trim()
  const symbol = lead.match(/\$$/)?.[0] ?? ''
  const digits = match[2]!.replace(/\D/g, '')
  return {
    word: lead.slice(0, lead.length - symbol.length).trim(),
    symbol,
    separator: match[2]!.match(/[.,]/)?.[0] ?? '',
    tail: match[3]!.trim(),
    // Slots are fixed by place value, so moving between plans rolls each digit
    // from its old number to its new one instead of re-rendering the figure.
    slots: Array.from({ length: PLACES }, (_, i) => {
      const place = PLACES - 1 - i
      const used = place < digits.length
      return {
        place,
        used,
        digit: used ? Number(digits[digits.length - 1 - place]) : 0,
        delay: used ? (digits.length - 1 - place) * 130 : 0,
      }
    }),
  }
})
</script>

<template>
  <span class="figure" aria-hidden="true">
    <template v-if="parts">
      <span v-if="parts.word" class="small word">{{ parts.word }}</span>
      <span v-if="parts.symbol" class="symbol">{{ parts.symbol }}</span>
      <template v-for="slot in parts.slots" :key="slot.place">
        <span class="slot" :class="{ unused: !slot.used }">
          <span
            class="reel"
            :style="{
              transform: `translateY(${rolled ? -(10 + slot.digit) : 0}em)`,
              transitionDelay: `${slot.delay}ms`,
            }"
          >
            <span v-for="n in 20" :key="n">{{ (n - 1) % 10 }}</span>
          </span>
        </span>
        <span v-if="slot.place === 3" class="separator" :class="{ unused: !slot.used }">{{ parts.separator || ',' }}</span>
      </template>
      <span v-if="parts.tail" class="small tail">{{ parts.tail }}</span>
    </template>
    <template v-else>{{ value }}</template>
  </span>
</template>

<style scoped>
.figure {
  display: inline-flex;
  align-items: baseline;
  font-family: var(--font-sans);
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  line-height: 1;
  white-space: nowrap;
}
.small { font-size: 0.34em; font-weight: 500; }
.word { margin-right: 0.5em; }
.tail { margin-left: 0.4em; }
.symbol { margin-right: 0.03em; }
.slot {
  display: inline-block;
  width: 0.62em;
  height: 1em;
  overflow: hidden;
  /* Keeps the baseline on the digits; overflow would otherwise move it to the box edge. */
  align-self: flex-end;
  transition: width 0.6s var(--ease), opacity 0.4s var(--ease);
}
.separator { display: inline-block; width: 0.26em; transition: width 0.6s var(--ease), opacity 0.4s var(--ease); }
.unused { width: 0; opacity: 0; }
.reel { display: block; transition: transform 1.4s cubic-bezier(0.16, 1, 0.3, 1); }
.reel > span { display: block; height: 1em; text-align: center; }
@media (prefers-reduced-motion: reduce) {
  .reel { transition: none; }
}
</style>

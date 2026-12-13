<script setup lang="ts">
// Opens the price dialog for an offer. Use this instead of printing a price.
import { computed } from 'vue'
import { usePriceReveal, type PriceOffer } from '../../composables/usePriceReveal'
import { useI18n } from '../../i18n'

const props = withDefaults(
  defineProps<{
    offer: PriceOffer
    /** Index of the plan to reveal first. */
    plan?: number
    variant?: 'primary' | 'secondary' | 'light' | 'outline-light'
    size?: 'md' | 'sm'
    block?: boolean
  }>(),
  { plan: 0, variant: 'secondary', size: 'md', block: false },
)

const { t } = useI18n()
const { current, plansFor } = usePriceReveal()

const label = computed(() => (props.offer === 'b2b' ? t.value.price.showQuoted : t.value.price.show))
const planName = computed(() => plansFor(props.offer)[props.plan]?.name)

function open(e: MouseEvent) {
  const button = e.currentTarget as HTMLButtonElement
  // Safari does not focus a clicked button; without this, focus is lost when the dialog closes.
  button.focus({ preventScroll: true })
  const box = button.getBoundingClientRect()
  current.value = { offer: props.offer, plan: props.plan, x: box.left + box.width / 2, y: box.top + box.height / 2 }
}
</script>

<template>
  <button
    type="button"
    :class="['btn', `btn--${variant}`, { 'btn--sm': size === 'sm', 'btn--block': block }]"
    :aria-label="`${label}: ${planName}`"
    aria-haspopup="dialog"
    @click="open"
  >
    {{ label }}
  </button>
</template>

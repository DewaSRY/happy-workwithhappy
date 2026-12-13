import { computed } from 'vue'
import { serviceIntent, type Intent, type ServiceKey } from '../data/site'
import { useI18n } from '../i18n'
import type { Plan } from '../i18n/en'

export type PriceOffer = ServiceKey | 'vault'

/** `x`/`y` is the centre of the button that opened the dialog, so it can grow from there. */
type OpenPrice = { offer: PriceOffer; plan: number; x: number; y: number }

/** What a plan costs in words, without the amount. Safe to show on the page. */
export function planNote(plan: Plan) {
  return plan.figure ? `${plan.price}, ${plan.unit}` : plan.unit
}

/**
 * Prices are never printed on a page. A PriceButton asks for one and the single
 * PriceDialog in App.vue reveals it, then hands the visitor over to Happy.
 */
export function usePriceReveal() {
  const { t } = useI18n()
  const current = useState<OpenPrice | null>('price-reveal', () => null)

  const plansFor = (offer: PriceOffer): Plan[] =>
    offer === 'vault'
      ? [{ name: t.value.nav.vault, price: t.value.vault.price, unit: t.value.vault.priceNote, detail: '' }]
      : t.value.services[offer].pricing.plans

  const intentFor = (offer: PriceOffer): Intent => (offer === 'vault' ? 'vault' : serviceIntent[offer])

  const plans = computed(() => (current.value ? plansFor(current.value.offer) : []))

  return { current, plans, plansFor, intentFor }
}

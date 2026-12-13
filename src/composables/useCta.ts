import { computed } from 'vue'
import { bookingLinks, vaultCheckoutUrl, whatsappLink, type Intent } from '../data/site'
import { useI18n } from '../i18n'

export type CtaTarget = { href: string; label: string; external: boolean }

/**
 * Resolves a visitor intent to the right label and destination.
 * Booking/checkout URLs from data/site.ts win; otherwise WhatsApp opens with a message
 * prefilled for that intent, so Happy knows immediately what the visitor wants.
 */
export function useCta() {
  const { t } = useI18n()

  /** `plan` adds the package the visitor was looking at to the prefilled message. */
  const resolve = (intent: Intent, label?: string, plan?: string): CtaTarget => {
    const about = plan ? ` ${t.value.messages.plan.replace('{plan}', plan)}` : ''
    const msg = t.value.messages[intent] + about
    if (intent === 'vault') {
      return vaultCheckoutUrl
        ? { href: vaultCheckoutUrl, label: label ?? t.value.cta.vault, external: true }
        : { href: whatsappLink(msg), label: label ?? t.value.cta.vaultManual, external: true }
    }
    const booking = bookingLinks[intent]
    const defaults: Record<Exclude<Intent, 'vault'>, string> = {
      discovery: t.value.cta.discovery,
      marketEntry: t.value.cta.marketEntry,
      language: t.value.cta.language,
      contact: t.value.cta.contact,
    }
    return { href: booking || whatsappLink(msg), label: label ?? defaults[intent], external: true }
  }

  return { resolve, hasCheckout: computed(() => Boolean(vaultCheckoutUrl)) }
}

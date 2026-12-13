// Language-independent data for Work With Happy.
// All visible copy lives in src/i18n (en.ts and id.ts).

export const SITE_URL = 'https://workwithhappy.com'
export const BRAND = 'Work With Happy'
export const FOUNDER = 'Happy Gultom'

const WHATSAPP_NUMBER = '6281113021551'

export const contact = {
  whatsappNumber: WHATSAPP_NUMBER,
  whatsappDisplay: '+62 811-1302-1551',
  email: 'happygultom@workwithhappy.com',
  linkedin: 'https://www.linkedin.com/in/happy-gultom-6b2bb064/',
  city: 'Jakarta',
  country: 'Indonesia',
}

/**
 * What the visitor wants to do. Every CTA on the site maps to one intent,
 * so the button label, the destination and the prefilled message always match.
 */
export type Intent = 'discovery' | 'marketEntry' | 'language' | 'vault' | 'contact'

/**
 * OPTIONAL booking pages (Calendly, Cal.com, TidyCal…).
 * Leave empty to open WhatsApp with a message prefilled for that intent.
 * Paste a URL to send that CTA straight to a booking page instead.
 */
export const bookingLinks: Record<Exclude<Intent, 'vault'>, string> = {
  discovery: '',
  marketEntry: '',
  language: '',
  contact: '',
}

/**
 * OPTIONAL checkout URL for the B2B Outreach Template Vault (Gumroad, Lemon Squeezy, Payhip…).
 * While empty, the Vault CTA becomes "Request the bundle" and opens a prefilled WhatsApp message.
 */
export const vaultCheckoutUrl = ''

/** Dials Happy directly. */
export const phoneLink = `tel:+${WHATSAPP_NUMBER}`

export function whatsappLink(text: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
}

export function mailtoLink(subject: string, body = '') {
  const q = new URLSearchParams({ subject, body }).toString().replace(/\+/g, '%20')
  return `mailto:${contact.email}?${q}`
}

/**
 * Happy's photos. She prefers to keep her face to the About page, so do not use these anywhere else.
 * Other pages introduce her through `HappyNote`. Cutouts are cropped to stand on a section's bottom edge.
 */
export const aboutPhotos = {
  front: { src: '/happy-immage/happy-front-cutout.webp', width: 712, height: 1063 },
  lookUp: { src: '/happy-immage/happy-look-up-cutout.webp', width: 512, height: 1068 },
  original: '/happy-immage/happy-image-happy-look-front.jpeg',
}

/** Homepage hero background. AVIF first, JPEG fallback. */
export const heroBackground = {
  avif: '/brand/brand_discussion.avif',
  jpg: '/brand/brand_discussion-1600.jpg',
  width: 3270,
  height: 2180,
}

/** Used for link previews (Open Graph / social cards). */
export const ogImage = '/brand/og-card.jpg'

export type ServiceKey = 'va' | 'b2b' | 'bahasa'

export const routes = {
  home: '/',
  services: '/services',
  va: '/services/executive-virtual-assistant',
  b2b: '/services/b2b-sales-market-entry',
  bahasa: '/services/bahasa-indonesia-tutoring',
  insights: '/resources/insights',
  vault: '/resources/b2b-template-vault',
  about: '/about',
  contact: '/contact',
} as const

export const serviceIntent: Record<ServiceKey, Intent> = {
  va: 'discovery',
  b2b: 'marketEntry',
  bahasa: 'language',
}

/** Machine-readable prices, used by structured data. Display copy lives in i18n. */
export const offers = {
  va: [
    { name: 'Trial Pack — 10 hours', price: 300 },
    { name: 'Starter — 20 hours per month', price: 550 },
    { name: 'Growth — 40 hours per month', price: 1050 },
  ],
  b2b: [] as { name: string; price: number }[],
  bahasa: [
    { name: 'Weekday session, per hour', price: 10 },
    { name: 'Weekend session, per hour', price: 20 },
  ],
  vault: { price: 29, referencePrice: 49 },
}

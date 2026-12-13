// Per-page head data consumed by app.vue through Nuxt's reactive useHead API.
// Nitro renders it on the server and Nuxt keeps it in sync after locale/route changes.
import type { RouteLocationNormalizedLoaded } from 'vue-router'
import { findArticle } from './data/articles'
import { BRAND, contact, FOUNDER, images, offers, ogImage, routes, SITE_URL, type ServiceKey } from './data/site'
import type { Messages } from './i18n/en'

type JsonLd = Record<string, unknown>
export type HeadData = {
  origin: string
  title: string
  description: string
  path: string
  image: string
  type: 'website' | 'article' | 'product'
  noindex?: boolean
  jsonLd: JsonLd[]
}

const ORG_ID = `${SITE_URL}/#organization`
const PERSON_ID = `${SITE_URL}/#happy`
const abs = (path: string) => `${SITE_URL}${path === '/' ? '/' : path}`

const organization = (t: Messages): JsonLd => ({
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': ORG_ID,
  name: BRAND,
  url: SITE_URL,
  description: t.meta.description,
  image: abs(ogImage),
  email: contact.email,
  telephone: `+${contact.whatsappNumber}`,
  founder: { '@id': PERSON_ID },
  address: { '@type': 'PostalAddress', addressLocality: contact.city, addressCountry: 'ID' },
  areaServed: ['Indonesia', 'Europe', 'Southeast Asia'],
  knowsLanguage: ['en', 'id'],
  sameAs: [contact.linkedin],
})

const person = (): JsonLd => ({
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': PERSON_ID,
  name: FOUNDER,
  jobTitle: 'Founder',
  worksFor: { '@id': ORG_ID },
  image: abs(images.portrait.src),
  knowsLanguage: ['id', 'en'],
  homeLocation: { '@type': 'Place', name: `${contact.city}, ${contact.country}` },
  sameAs: [contact.linkedin],
})

const breadcrumbs = (items: { name: string; path: string }[]): JsonLd => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: abs(it.path) })),
})

const service = (key: ServiceKey, t: Messages): JsonLd => {
  const s = t.services[key]
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: s.nav,
    serviceType: s.eyebrow,
    description: s.seo.description,
    url: abs(routes[key]),
    provider: { '@id': ORG_ID },
    areaServed: ['Indonesia', 'Europe', 'Southeast Asia'],
    audience: { '@type': 'BusinessAudience', name: s.audience.join(', ') },
    ...(offers[key].length
      ? {
          offers: offers[key].map((o) => ({
            '@type': 'Offer',
            name: o.name,
            price: o.price,
            priceCurrency: 'USD',
            url: abs(routes[key]),
          })),
        }
      : {}),
  }
}

export function headFor(route: RouteLocationNormalizedLoaded, t: Messages): HeadData {
  const title = (page: string) => `${page} | ${BRAND}`
  const base = { origin: SITE_URL, path: route.path, image: abs(ogImage), type: 'website' as const }
  const home = { name: t.common.home, path: '/' }

  switch (route.name) {
    case 'home':
      return {
        ...base,
        title: t.meta.homeTitle,
        description: t.meta.description,
        jsonLd: [
          organization(t),
          person(),
          { '@context': 'https://schema.org', '@type': 'WebSite', name: BRAND, url: SITE_URL, publisher: { '@id': ORG_ID } },
        ],
      }
    case 'services':
      return {
        ...base,
        title: title(`${t.common.services} — Executive Support, Market Entry & Bahasa Indonesia`),
        description: t.servicesPage.lede,
        jsonLd: [
          organization(t),
          breadcrumbs([home, { name: t.common.services, path: routes.services }]),
        ],
      }
    case 'va':
    case 'b2b':
    case 'bahasa': {
      const key = route.name as ServiceKey
      const s = t.services[key]
      return {
        ...base,
        title: title(s.seo.title),
        description: s.seo.description,
        image: abs(images[key === 'va' ? 'lobby' : key === 'b2b' ? 'portrait' : 'seated'].src),
        jsonLd: [
          service(key, t),
          breadcrumbs([home, { name: t.common.services, path: routes.services }, { name: s.nav, path: routes[key] }]),
        ],
      }
    }
    case 'vault':
      return {
        ...base,
        type: 'product',
        title: title(t.vault.seo.title),
        description: t.vault.seo.description,
        jsonLd: [
          {
            '@context': 'https://schema.org',
            '@type': 'Product',
            name: 'B2B Outreach Template Vault',
            description: t.vault.seo.description,
            brand: { '@type': 'Brand', name: BRAND },
            offers: {
              '@type': 'Offer',
              price: offers.vault.price,
              priceCurrency: 'USD',
              availability: 'https://schema.org/InStock',
              url: abs(routes.vault),
              seller: { '@id': ORG_ID },
            },
          },
          breadcrumbs([home, { name: t.nav.insights, path: routes.insights }, { name: t.nav.vault, path: routes.vault }]),
        ],
      }
    case 'insights':
      return {
        ...base,
        title: title(t.insights.seo.title),
        description: t.insights.seo.description,
        jsonLd: [breadcrumbs([home, { name: t.nav.insights, path: routes.insights }])],
      }
    case 'article': {
      const a = findArticle(String(route.params.slug))
      if (!a) break
      const path = `${routes.insights}/${a.slug}`
      return {
        ...base,
        type: 'article',
        title: title(a.title),
        description: a.description,
        // Planned articles stay out of search results until their full text is published.
        noindex: !a.published,
        jsonLd: [
          ...(a.published
            ? [{
                '@context': 'https://schema.org',
                '@type': 'Article',
                headline: a.title,
                description: a.description,
                inLanguage: 'en',
                mainEntityOfPage: abs(path),
                image: abs(ogImage),
                author: { '@type': 'Person', '@id': PERSON_ID, name: FOUNDER, url: abs(routes.about) },
                publisher: { '@id': ORG_ID },
                ...(a.datePublished ? { datePublished: a.datePublished, dateModified: a.datePublished } : {}),
              }]
            : []),
          breadcrumbs([home, { name: t.nav.insights, path: routes.insights }, { name: a.title, path }]),
        ],
      }
    }
    case 'about':
      return {
        ...base,
        title: title(t.about.seo.title),
        description: t.about.seo.description,
        image: abs(images.lobby.src),
        jsonLd: [
          { '@context': 'https://schema.org', '@type': 'AboutPage', url: abs(routes.about), mainEntity: { '@id': PERSON_ID } },
          person(),
          breadcrumbs([home, { name: t.nav.about, path: routes.about }]),
        ],
      }
    case 'contact':
      return {
        ...base,
        title: title(t.contact.seo.title),
        description: t.contact.seo.description,
        jsonLd: [
          { '@context': 'https://schema.org', '@type': 'ContactPage', url: abs(routes.contact), about: { '@id': ORG_ID } },
          organization(t),
          breadcrumbs([home, { name: t.nav.contact, path: routes.contact }]),
        ],
      }
  }
  return { ...base, title: title(t.notFound.title), description: t.meta.description, noindex: true, jsonLd: [] }
}


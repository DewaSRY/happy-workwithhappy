// Per-page head data consumed by app.vue through Nuxt's reactive useHead API.
// Nitro renders it on the server and Nuxt keeps it in sync after locale/route changes.
//
// Structured data only states what the visible page says. Prices stay out of it on purpose:
// the site never prints an amount, so search engines should not show one either.
import type { RouteLocationNormalizedLoaded } from 'vue-router'
import { findArticle, publishedArticles } from './data/articles'
import { aboutPhotos, BRAND, contact, FOUNDER, ogImage, routes, SITE_URL, type ServiceKey } from './data/site'
import type { Messages } from './i18n/en'

type JsonLd = Record<string, unknown>
export type HeadData = {
  title: string
  description: string
  /** Absolute canonical URL. Missing on pages that do not exist. */
  canonical?: string
  image: string
  type: 'website' | 'article'
  noindex?: boolean
  jsonLd: JsonLd[]
}

const ORG_ID = `${SITE_URL}/#organization`
const PERSON_ID = `${SITE_URL}/#happy`
const SITE_ID = `${SITE_URL}/#website`
const abs = (path: string) => `${SITE_URL}${path}`

const organization = (t: Messages): JsonLd => ({
  '@type': 'Organization',
  '@id': ORG_ID,
  name: BRAND,
  url: abs('/'),
  description: t.meta.organization,
  image: abs(ogImage.src),
  email: contact.email,
  telephone: `+${contact.whatsappNumber}`,
  founder: { '@id': PERSON_ID },
  address: { '@type': 'PostalAddress', addressLocality: contact.city, addressCountry: 'ID' },
  knowsLanguage: ['en', 'id'],
})

// Happy's photo belongs to the About page only, so only that page passes an image.
const person = (image?: string): JsonLd => ({
  '@type': 'Person',
  '@id': PERSON_ID,
  name: FOUNDER,
  url: abs(routes.about),
  jobTitle: 'Founder',
  worksFor: { '@id': ORG_ID },
  ...(image ? { image: abs(image) } : {}),
  knowsLanguage: ['id', 'en'],
  homeLocation: { '@type': 'Place', name: `${contact.city}, ${contact.country}` },
  sameAs: [contact.linkedin],
})

const website = (): JsonLd => ({
  '@type': 'WebSite',
  '@id': SITE_ID,
  name: BRAND,
  url: abs('/'),
  inLanguage: 'en',
  publisher: { '@id': ORG_ID },
})

const breadcrumbs = (items: { name: string; path: string }[]): JsonLd => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: abs(it.path) })),
})

const service = (s: { name: string; type: string; description: string; path: string; audience: string[]; area?: JsonLd }): JsonLd => ({
  '@type': 'Service',
  '@id': `${abs(s.path)}#service`,
  name: s.name,
  serviceType: s.type,
  description: s.description,
  url: abs(s.path),
  provider: { '@id': ORG_ID },
  audience: { '@type': 'BusinessAudience', name: s.audience.join(', ') },
  ...(s.area ? { areaServed: s.area } : {}),
})

const JAKARTA: JsonLd = { '@type': 'City', name: 'Jakarta' }
const INDONESIA: JsonLd = { '@type': 'Country', name: 'Indonesia' }
/** Lessons are online, so they have no service area. */
const serviceArea: Record<ServiceKey, JsonLd | undefined> = { va: JAKARTA, b2b: INDONESIA, bahasa: undefined }

export function headFor(route: RouteLocationNormalizedLoaded, t: Messages): HeadData {
  const title = (page: string) => `${page} | ${BRAND}`
  const home = { name: t.common.home, path: '/' }
  const services = { name: t.common.services, path: routes.services }

  /** Every page describes the business, the site and Happy, so each one stands on its own. */
  const page = (
    path: string,
    head: Pick<HeadData, 'title' | 'description'> & Partial<HeadData>,
    nodes: JsonLd[] = [],
    photo?: string,
  ): HeadData => ({
    canonical: abs(path),
    image: abs(ogImage.src),
    type: 'website',
    ...head,
    jsonLd: [{ '@context': 'https://schema.org', '@graph': [organization(t), website(), person(photo), ...nodes] }],
  })

  switch (route.name) {
    case 'home':
      return page(routes.home, { title: t.meta.homeTitle, description: t.meta.description })
    case 'services':
      return page(
        routes.services,
        { title: title(t.servicesPage.seo.title), description: t.servicesPage.seo.description },
        [breadcrumbs([home, services])],
      )
    case 'va':
    case 'b2b':
    case 'bahasa': {
      const key = route.name as ServiceKey
      const s = t.services[key]
      const path = routes[key]
      return page(path, { title: title(s.seo.title), description: s.seo.description }, [
        service({ name: s.nav, type: s.eyebrow, description: s.seo.description, path, audience: s.audience, area: serviceArea[key] }),
        breadcrumbs([home, services, { name: s.nav, path }]),
      ])
    }
    case 'jakarta': {
      const j = t.jakarta
      const path = routes.jakarta
      return page(path, { title: title(j.seo.title), description: j.seo.description }, [
        service({ name: j.nav, type: j.nav, description: j.seo.description, path, audience: j.audience, area: JAKARTA }),
        breadcrumbs([home, services, { name: j.nav, path }]),
      ])
    }
    case 'vault':
      // Described as a creative work, not a Product: Google requires a price for products.
      return page(routes.vault, { title: title(t.vault.seo.title), description: t.vault.seo.description }, [
        {
          '@type': 'CreativeWork',
          name: 'B2B Outreach Template Vault',
          description: t.vault.seo.description,
          url: abs(routes.vault),
          creator: { '@id': ORG_ID },
        },
        breadcrumbs([home, { name: t.nav.vault, path: routes.vault }]),
      ])
    case 'insights':
      return page(
        routes.insights,
        {
          title: title(t.insights.seo.title),
          description: t.insights.seo.description,
          // Nothing to read here yet. The first published article switches this on by itself.
          noindex: !publishedArticles().length,
        },
        [breadcrumbs([home, { name: t.nav.insights, path: routes.insights }])],
      )
    case 'article': {
      const a = findArticle(String(route.params.slug))
      if (!a) break
      const path = `${routes.insights}/${a.slug}`
      return page(
        path,
        {
          type: 'article',
          title: title(a.seoTitle),
          description: a.description,
          // Planned articles stay out of search results until their full text is published.
          noindex: !a.published,
        },
        [
          ...(a.published
            ? [{
                '@type': 'Article',
                headline: a.title,
                description: a.description,
                inLanguage: 'en',
                mainEntityOfPage: abs(path),
                image: abs(ogImage.src),
                author: { '@id': PERSON_ID },
                publisher: { '@id': ORG_ID },
                ...(a.datePublished ? { datePublished: a.datePublished, dateModified: a.dateModified ?? a.datePublished } : {}),
              }]
            : []),
          breadcrumbs([home, { name: t.nav.insights, path: routes.insights }, { name: a.title, path }]),
        ],
      )
    }
    case 'about':
      return page(
        routes.about,
        { title: title(t.about.seo.title), description: t.about.seo.description },
        [
          { '@type': 'AboutPage', url: abs(routes.about), mainEntity: { '@id': PERSON_ID } },
          breadcrumbs([home, { name: t.nav.about, path: routes.about }]),
        ],
        aboutPhotos.original,
      )
    case 'contact':
      return page(routes.contact, { title: title(t.contact.seo.title), description: t.contact.seo.description }, [
        { '@type': 'ContactPage', url: abs(routes.contact), about: { '@id': ORG_ID } },
        breadcrumbs([home, { name: t.nav.contact, path: routes.contact }]),
      ])
  }
  return {
    title: title(t.notFound.title),
    description: t.meta.description,
    image: abs(ogImage.src),
    type: 'website',
    noindex: true,
    jsonLd: [],
  }
}

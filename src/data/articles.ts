// Planned Insights articles. Written in English for international search.
//
// Each article is "in preparation" until its body is written. While `published` is false,
// the page shows the planned outline, is marked noindex, is left out of the sitemap
// and carries no Article schema. To publish: write `body`, set `published: true`
// and fill `datePublished` (YYYY-MM-DD).
import type { ServiceKey } from './site'

export type Article = {
  slug: string
  title: string
  /** Shorter title for search results, where about 40 characters fit before the brand name. */
  seoTitle: string
  description: string
  category: 'Operations' | 'Market Entry' | 'Culture & Language' | 'Sales'
  /** The commercial page this article supports. */
  related: ServiceKey | 'vault'
  outline: string[]
  /** Paragraphs of the finished article. Each item may start with "## " to make a subheading. */
  body?: string[]
  published: boolean
  datePublished?: string
  dateModified?: string
}

export const articles: Article[] = [
  {
    slug: 'executive-virtual-assistant-jakarta-vs-local-office',
    title: 'Hiring an Executive Virtual Assistant in Jakarta vs. Opening a Local Office',
    seoTitle: 'Jakarta Executive Assistant or Local Office?',
    description:
      'When does a Jakarta-based executive assistant give you enough local presence, and when do you really need an office? A practical comparison for foreign founders.',
    category: 'Operations',
    related: 'va',
    outline: [
      'What "local presence" actually means to Indonesian partners',
      'What an executive assistant in Jakarta can and cannot do for you',
      'The real set-up cost and time of a local office',
      'A simple decision checklist for your first 12 months',
    ],
    published: false,
  },
  {
    slug: 'indonesian-business-etiquette-foreign-ceos',
    title: 'Indonesian Business Etiquette for Foreign CEOs & Market-Entry Teams',
    seoTitle: 'Indonesian Business Etiquette for Executives',
    description:
      'Greetings, hierarchy, meetings, follow-ups and saying "no" politely: the etiquette that shapes first impressions in Indonesian business.',
    category: 'Culture & Language',
    related: 'bahasa',
    outline: [
      'First meetings: greetings, titles and business cards',
      'Hierarchy and who speaks for the company',
      'Reading indirect answers and polite refusals',
      'Following up without pushing too hard',
    ],
    published: false,
  },
  {
    slug: 'hospitality-tech-enter-bali-jakarta-hotel-markets',
    title: 'How Foreign Hospitality Tech Brands Can Enter Bali & Jakarta Hotel Markets',
    seoTitle: 'Selling Hotel Tech in Bali and Jakarta',
    description:
      'Who decides, how hotel groups buy, and how to get your first meetings with properties in Bali and Jakarta.',
    category: 'Market Entry',
    related: 'b2b',
    outline: [
      'How hotel buying decisions are made in Indonesia',
      'Bali and Jakarta: two different markets',
      'Mapping owners, operators and property teams',
      'A first-90-days outreach plan',
    ],
    published: false,
  },
  {
    slug: 'practical-bahasa-indonesia-expat-directors-first-30-days',
    title: 'Practical Bahasa Indonesia for Expat Directors: First 30 Days in Jakarta',
    seoTitle: 'Bahasa Indonesia for Expats: First 30 Days',
    description:
      'The phrases, polite forms and daily situations that matter most in your first month leading a team in Jakarta.',
    category: 'Culture & Language',
    related: 'bahasa',
    outline: [
      'Week 1: greetings, names and polite forms of address',
      'Week 2: the office, meetings and small talk',
      'Week 3: drivers, restaurants and getting around',
      'Week 4: polite requests and simple negotiation',
    ],
    published: false,
  },
  {
    slug: 'jakarta-b2b-sales-partner-before-country-manager',
    title: 'Why Foreign Companies Use a Jakarta B2B Sales Partner Before Hiring Country Managers',
    seoTitle: 'Sales Partner or Country Manager?',
    description:
      'Test demand, learn the market and build first relationships before you commit to a full-time country manager.',
    category: 'Sales',
    related: 'b2b',
    outline: [
      'The risk of hiring a country manager too early',
      'What a sales partner can validate in weeks, not months',
      'How to brief a partner and measure progress',
      'When it is time to hire full-time',
    ],
    published: false,
  },
  {
    slug: 'executive-travel-ground-support-checklist-jakarta',
    title: 'Executive Travel & Ground Support Checklist for CEOs Visiting Jakarta',
    seoTitle: 'Jakarta Business Trip Checklist for CEOs',
    description:
      'Airport arrival, drivers, traffic, meeting venues and back-up plans: a checklist for a smooth executive visit to Jakarta.',
    category: 'Operations',
    related: 'va',
    outline: [
      'Before you fly: entry, schedule and time-zone planning',
      'Arrival, drivers and getting around in Jakarta traffic',
      'Choosing meeting venues and hotels',
      'A day-by-day visit checklist',
    ],
    published: false,
  },
  {
    slug: 'cost-full-time-jakarta-bd-hire-vs-fractional-b2b-partner',
    title: 'Cost Comparison: Full-Time Jakarta BD Hire vs. Fractional B2B Partner',
    seoTitle: 'Jakarta BD Hire vs. Fractional Partner Cost',
    description:
      'Salary, benefits, recruitment time and management effort compared with a fractional business-development partner.',
    category: 'Sales',
    related: 'b2b',
    outline: [
      'The full cost of a full-time hire, beyond salary',
      'What a fractional partner costs and includes',
      'Speed to first meetings: a side-by-side view',
      'Which model fits which stage of market entry',
    ],
    published: false,
  },
  {
    slug: 'mistakes-foreign-executives-negotiating-indonesian-distributors',
    title: 'Top Mistakes Foreign Executives Make When Negotiating With Indonesian Distributors',
    seoTitle: 'Negotiating With Indonesian Distributors',
    description:
      'Common mistakes in tone, timing, exclusivity and follow-up, and what to do instead when working with Indonesian distributors.',
    category: 'Sales',
    related: 'vault',
    outline: [
      'Moving to price before the relationship is ready',
      'Misreading "yes" and polite silence',
      'Exclusivity terms that backfire',
      'Following up in the right channel and tone',
    ],
    published: false,
  },
]

export function findArticle(slug: string) {
  return articles.find((a) => a.slug === slug)
}

/** Only finished articles are promoted on other pages, indexed and listed in the sitemap. */
export function publishedArticles(related?: Article['related']) {
  return articles.filter((a) => a.published && (!related || a.related === related))
}

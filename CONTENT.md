# Work With Happy — Content and Publishing Guide

## Purpose

This guide keeps page copy, translations, calls to action, imagery and metadata aligned with the brand. Read it with `BRAND.md` for voice and `DESIGN.md` for visual implementation.

## Content sources

| Content type                                                | Source of truth                    |
| ----------------------------------------------------------- | ---------------------------------- |
| Shared EN/ID UI and page copy                               | `src/i18n/en.ts`, `src/i18n/id.ts` |
| Contact details, booking links, checkout URL, shared images | `src/data/site.ts`                 |
| Insight articles                                            | `src/data/articles.ts`             |
| File-based routes and page registration | `src/pages` |
| Per-route metadata, social tags and JSON-LD                 | `src/seo.ts`                       |

Amounts appear only in the price dialog (`PriceButton`). Quoted plans use `figure` in the plan data to choose what the dialog animates.

Do not duplicate contact details, offer prices, booking URLs or CTA messages in page components. Update the shared source and consume it.

## Bilingual workflow

- English and Indonesian translation objects must keep the same shape and key paths.
- Write the English content for clarity first, then create an idiomatic Indonesian equivalent. Do not translate a UI label literally if it reads unnaturally.
- Preserve names, figures, prices, route intent and explicit service limits across both languages.
- A client locale change updates document language and head metadata. Initial SSR HTML is English, so English remains the hydration baseline.
- Test both locales at phone and desktop widths. Text expansion must not be fixed with truncation or smaller type.
- If a complete translation is unavailable, do not ship a mixed-language visitor experience or invented equivalent.

## Page content structure

A standard page should have:

1. A page-specific eyebrow.
2. One H1 with a clear subject.
3. A lede explaining the audience or outcome.
4. Focused sections that each answer one question.
5. One primary next action, repeated only when the content journey warrants it.

Use `PageHero` for the standard template. The home page may remain bespoke because it establishes the full narrative rather than serving one topic.

For a service page, keep the sequence useful:

1. Visitor problem and service promise.
2. What is included or delivered.
3. Operating context, process or limits.
4. Pricing or engagement model.
5. Focused final CTA.

## CTA content

All commercial calls to action should map to one shared intent:

- Executive support: `discovery`
- Indonesia / market-entry: `marketEntry`
- Language learning: `language`
- Outreach resources: `vault`
- Partnership or other enquiry: `contact`

Use the established label in `BRAND.md`. The destination and prefilled message belong in the shared site data, not duplicated in a page. Use `CtaButton` so external-link behavior and CTA styling stay consistent.

If a destination is not yet connected, use an honest request label rather than pretending a checkout or booking flow exists.

## Image selection and metadata

Choose an image for a clear content role: founder presence (About page only), Jakarta context, working environment or a specific service. Do not add photography solely to fill a gap.

Before publishing:

- Select the tightest useful crop; do not rely on a focal subject being hidden on mobile.
- Use descriptive alt text for an informative image.
- Use empty alt text for atmosphere-only or duplicated imagery.
- Mark purely decorative visuals with `aria-hidden`.
- Load the primary above-the-fold hero eagerly.
- Lazy-load below-the-fold images.
- Add width and height where practical to reduce layout shift.
- Keep original photography and approved derivatives; do not overwrite a shared asset in place.

## Article publishing

Articles are stored in `src/data/articles.ts`.

An article entry should have:

- A stable slug that will not need to change.
- A specific, truthful title and summary.
- A category and useful published date.
- Complete article body for the published state.
- A real author attribution.
- Appropriate SEO copy and structured-data inputs.

Set `published: true` only when the article is ready. Draft or planned routes must remain non-indexable. Never publish placeholder body copy, invented citations or claims without evidence.

Article copy should be practical, local and calm. It should help a reader make a decision or understand a Jakarta/Indonesia operating context, not restate service marketing.

## SEO workflow

Update `src/seo.ts` whenever a route or article is added or materially changed.

Check:

- Unique page title and description.
- Canonical URL.
- Open Graph title, description and approved image.
- Locale metadata for the rendered language.
- Structured data matching visible page content.
- `noindex` for drafts, not-found pages or transitional content when appropriate.
- Correct SSR HTML and status for every public route.

Do not make metadata claims that are absent from the visible page. Do not add testimonials, ratings or organization details to structured data unless they are real and supported.

The keyword map, article briefs and launch checklist live in `docs/SEO.md`.

- Unpublished articles are promoted nowhere except the Insights page. Publishing one adds it to the homepage, service pages and sitemap, and makes the Insights page indexable.
- Give every article a `seoTitle` of about 40 characters. Set `dateModified` only after a real change.
- `server/middleware/canonical-url.ts` redirects www, trailing slashes and capital letters. When a public URL changes, add its 301 there.

## New page checklist

1. Add the file-based route in `src/pages`.
2. Add paired EN and ID keys.
3. Register metadata and structured data in `src/seo.ts`.
4. Use shared layout, section and CTA components.
5. Confirm the page has exactly one H1.
6. Use the right CTA intent and shared contact data.
7. Select and describe imagery intentionally.
8. Test desktop/mobile layout, keyboard flow and reduced motion.
9. Verify the route's SSR response and sitemap visibility.
10. Run `npm run build`.

## Editing checklist

- The copy follows the voice and integrity rules in `BRAND.md`.
- No offer price, contact URL or CTA wording is duplicated unnecessarily.
- EN and ID keys are complete and equivalent in meaning.
- Claims are specific and supportable.
- Spelling, names and currency formatting are consistent across the site.
- Every CTA reaches the right intent.
- The page remains calm and usable rather than visually repetitive.

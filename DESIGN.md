# Work With Happy — Design System

## Purpose

This document is the implementation contract for a consistent editorial, boutique-consultancy interface. The visual language is generous whitespace, strong typography, thin rules, square corners, restrained coffee accents and real photography.

Use this hierarchy when making decisions:

1. Use an existing component and its documented API.
2. Use a global token or helper from `src/style.css`.
3. Add a new component only when the pattern recurs or needs shared behavior.
4. Add a local style only for page-specific composition, never for a new brand colour, type scale or spacing value.

`src/style.css` is the source of truth for token values. `BRAND.md` owns positioning, voice and offer-level decisions. `CONTENT.md` owns copy, localization, media and SEO workflows.

## Foundations

### Colour

Do not introduce literal colours in templates or component styles. Add a semantic token in `src/style.css` when a new, reusable role is needed.

| Token | Value | Role |
|---|---|---|
| `--ink` | `#171513` | Primary text, navigation, dark sections, primary buttons |
| `--paper` | `#FAF9F6` | Main page background |
| `--milk` | `#FDFAF3` | Backdrop for Happy's cutout photos (About only); pair with `.cutout` |
| `--white` | `#FFFFFF` | Cards and alternating sections |
| `--charcoal` | `#292522` | Secondary dark surface |
| `--espresso` | `#4A3428` | Primary coffee accent and primary-button hover |
| `--mocha` | `#765744` | Accent text and icons on light backgrounds |
| `--latte` | `#B69A80` | Accent text on dark backgrounds only |
| `--oat` | `#E8DED2` | Restrained feature background and text selection |
| `--warm-grey` | `#8A8178` | Decorative metadata only; not body text |
| `--text` | `var(--ink)` | Default foreground |
| `--text-muted` | `#625A53` | Secondary text on light surfaces |
| `--text-on-dark` | `#F3EFEA` | Body text on dark surfaces |
| `--text-on-dark-muted` | `#B3AAA1` | Secondary text on dark surfaces |
| `--line` | Ink at 12% | Default rules and dividers |
| `--line-strong` | Ink at 28% | Stronger interactive borders |
| `--line-on-dark` | Paper at 14% | Rules and controls on dark surfaces |

Target balance: about 65% paper/white, 20% ink, 10% espresso/mocha and 5% latte/oat. Use at most one oat section on a page. Coffee is an accent, not a full-page theme.

### Contrast and surface rules

- Never use `--warm-grey` or `--latte` as text on a light surface.
- Use `--mocha` for accent text on light surfaces and `--latte` on dark surfaces.
- Use `.section--dark` rather than manually recolouring headings, body copy and links.
- A new state colour must be tokenized and checked for WCAG AA contrast before use.

### Typography

- Display: `DM Serif Display`, weight 400, italic only for a restrained accent.
- Body and interface: `Inter`, weights 400/500/600.
- Global scales are fluid: `--fs-display`, `--fs-h1`, `--fs-h2`, `--fs-h3`, `--fs-lede`, `--fs-body`, `--fs-small` and `--fs-label`.
- Use `.display` for home-page-level editorial statements, `.h1` for page titles, `.h2` for major sections and `.h3` for section subheads.
- Use the `.eyebrow` or `.label` helper for uppercase UI labels. Keep eyebrow tracking and punctuation in the existing style.
- Use one italic `<span class="accent">` within a headline, normally on the conceptual ending. Do not italicise the full heading.
- Prices, buttons, navigation, metadata and forms stay in Inter. Serif is for editorial moments, not dense interface copy.
- Do not declare ad hoc font sizes or line heights unless the element is a genuinely component-specific exception.

### Spacing, layout and shape

- Content width: `--max` (76rem), with responsive `--gutter`.
- Reading width: `--measure` (38rem).
- Section rhythm: `--section`, clamped from 5rem to 9rem.
- Base spacing: `--space-1` through `--space-7`, an 8-point-inspired scale. Prefer these tokens to arbitrary values.
- Breakpoints are usage-based: 40rem for phone-to-tablet changes, 56rem for major column stacking/recomposition, and 68rem for the desktop header.
- Prefer 1px rules (`--line`) and whitespace over boxed cards, decorative borders and heavy shadows.
- Corners are square or nearly square: `--radius-sm` (2px) and `--radius` (4px).
- Use `--shadow` sparingly and only where an element must lift from its surface.

## Core layout patterns

### Standard content page

Use this sequence unless the page has a strong reason to differ:

1. `PageHero` with eyebrow, title, lede and an optional relevant action.
2. White or paper content sections separated by whitespace and rules.
3. One optional oat feature section.
4. One focused `CtaBand` before the footer.

Omit the closing `CtaBand` for transactional destinations such as contact or where the page already ends in a complete action. Do not add a second competing CTA band.

### Home page

The home page intentionally uses a bespoke dark photographic hero followed by a deliberate sequence of proof, services, founder and insight content. Do not flatten it into the standard `PageHero` template.

### Section composition

- `SectionHeading` should provide the shared eyebrow/title/lede structure for major sections.
- Keep one clear purpose per section.
- Prefer a maximum of two content columns on desktop and stack them naturally on smaller screens.
- Avoid nested cards. A rule, typographic hierarchy and spacing usually communicate the grouping.

## Shared component contract

Components in `src/components` should own shared behavior and visual treatment. Page files own composition and page-specific copy, not new versions of shared controls.

### Layout

| Component | Use |
|---|---|
| `BrandMark` | The site wordmark in header/footer contexts. Do not substitute a raster logo. |
| `SiteHeader` | Site-wide navigation, language switch and responsive menu. |
| `SiteFooter` | Site-wide footer links, contact information and compliance copy. |

Preserve header behaviors when changing navigation:

- Menus expose `aria-expanded`.
- Escape closes open navigation.
- Hidden mobile navigation must remain non-interactive.
- Keyboard focus remains visible and is returned predictably after a menu closes.

### Sections

| Component | Use |
|---|---|
| `PageHero` | Standard internal-page hero with eyebrow, title, lede, breadcrumbs, actions and an optional `aside` slot. `stage` adds a milk-white backdrop and stands the aside on the bottom edge (About only). |
| `SectionHeading` | Shared eyebrow, heading, lede and optional slotted content. Defaults to `h2`; choose the semantic level explicitly when hierarchy requires it. |
| `CtaBand` | Final conversion moment on a standard page. Keep one intent and one concise supporting message. |
| `ServicePillar` | Repeated service introduction with consistent hierarchy. |
| `PriceDialog` | The price reveal. Mounted once in `App.vue`; never mount it in a page. |
| `MorningTimeline` | The operational/day-in-the-life narrative. Use only when that evidence supports the page. |

### UI

| Component | Use |
|---|---|
| `CtaButton` | Every primary commercial action. |
| `PriceButton` | Opens `PriceDialog` for an offer. The only way a page refers to a price. |
| `RollingFigure` | The rolling digits inside `PriceDialog`. |
| `FaqList` | Accessible question/answer disclosures. |
| `ArticleCard` | Insight listing card with consistent title, category and metadata treatment. |
| `AppIcon` | Approved bundled Lucide icons. Add icons through `npm run icons`. |
| `TimeZones` | Shared Jakarta/visitor time-zone presentation. |
| `HappyNote` | A signed welcome card in an envelope, showing what Happy values. Replaces her portrait outside About. One per page; copy lives in `notes` in i18n. |
| `VaultVisual` | Product visual for the Template Vault. |

#### `CtaButton`

- Use `intent` for commercial or external actions: `discovery`, `marketEntry`, `language`, `vault` or `contact`.
- Use `to` for an internal route.
- Provide `intent` or `to`, never both. The component intentionally renders nothing without a destination.
- Intent CTAs open a new tab and must remain synchronized with `src/data/site.ts` and `src/i18n`.
- Variants are `primary`, `secondary`, `light` and `outline-light`; use light variants only on dark surfaces.
- Use `sm` only in compact navigation or metadata contexts. Use `block` only when the form/layout needs a full-width action.

#### Icons and decorative elements

- Decorative icons must be hidden from assistive technology.
- Pair icons with labels; do not use an icon alone for a primary action.
- Keep icon use functional or editorial. Do not decorate every heading or card.

## Media

### Photography

- Happy's face appears on the About page only, using the two photos in `public/happy-immage/` (`aboutPhotos` in `src/data/site.ts`). Everywhere else, including link previews, introduce her with `HappyNote`.
- Elsewhere, prefer real Jakarta and working-environment photography.
- Keep the subject natural, warm and calm; avoid generic staged stock and over-processed effects.
- Define the crop through the parent aspect ratio and `object-fit`; do not stretch images.
- Hero imagery may load eagerly when it is the page's primary visual.
- Below-the-fold imagery should be lazy loaded with meaningful intrinsic dimensions when available.
- Every informative image needs concise alt text describing its role. Purely atmospheric or redundant images use `alt=""` and, where appropriate, `aria-hidden="true"`.
- Store approved site imagery in `public/`; put import-bundled assets under `src/assets/`.

### Media treatment

Use the existing `.photo` helper for consistent crop, background and restrained zoom. A hover zoom must not reveal essential information; the same meaning must exist without hover.

## Motion

- Use `v-reveal` for section entrance motion. Apply it to meaningful groups, not every child.
- Entrance duration is 0.9s with `--ease`; route transitions are 0.25s.
- Interactive movement is limited to underline transitions, a small CTA-arrow nudge, 0.98 press scale and restrained image zoom.
- The price reveal is the one exception to quiet motion: the figure rolls in on a dark stage for about two seconds, then steps back for Happy's note and the call button. It only plays when asked for, any click skips it, and it must always end with the call button as the strongest element.
- Do not add any other looping, parallax or attention-seeking animation.
- All motion must become effectively instantaneous under `prefers-reduced-motion`.

## Accessibility baseline

Every change must preserve:

- One semantic H1 per page.
- Correct heading order; `SectionHeading.level` is not a substitute for reviewing the surrounding page.
- A skip link to `<main id="main">`, semantic landmarks and real links/buttons for their intended action.
- Visible focus with the global `:focus-visible` treatment.
- Keyboard-operable navigation, disclosures and forms.
- Associated labels, announced validation summaries and clear error recovery.
- Meaningful alt text for informative images and hidden decorative visuals.
- `aria-live` only for genuinely changing status, not routine page copy.

Use the contact form as the minimum form baseline: labels remain visible and validation is explicit. When improving validation, connect errors to affected fields rather than relying only on a visual summary.

## Definition of done

Before shipping a visual or content change:

1. The page works at phone, tablet and desktop widths without horizontal overflow.
2. Shared tokens and components are reused; literals are justified and limited to composition-specific values.
3. EN and ID copy remain shape-compatible and fit at all breakpoints.
4. Heading order, keyboard flow, focus, labels, contrast and reduced motion have been checked.
5. Image loading and alt text are intentional.
6. Each page has one clear conversion path, with the correct CTA intent.
7. SEO, metadata and structured data are updated for any new page or article.
8. `npm run build` passes, including Nuxt type checking and the Cloudflare Pages SSR build.

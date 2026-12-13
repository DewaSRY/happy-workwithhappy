# Work With Happy — website

Nuxt 4 + Vue 3 + TypeScript, rendered with SSR on Cloudflare Pages.

## Project standards

- [Brand guidelines](BRAND.md) — positioning, audience, voice, offers and CTA intent
- [Design system](DESIGN.md) — tokens, layout, components, motion and accessibility
- [SEO strategy](docs/SEO.md) — keyword map, article briefs and launch checklist
- [Content and publishing guide](CONTENT.md) — bilingual content, media, articles and SEO

## Commands
- `npm run dev` — local dev server
- `npm run build` — type-check and build the Nitro Cloudflare Pages SSR artifact in `dist/`
- `npm run preview` — serve the Cloudflare Pages build locally with Wrangler
- `npm run deploy` — build, then upload `dist/` to Cloudflare Pages
- `npm run hero` — rebuild the homepage hero sizes after replacing the original photo
- `npm run icons` — re-bundle the Lucide icons used in `src/`

## Where things live
- Copy: `src/i18n/en.ts` and `src/i18n/id.ts` (same shape; EN/ID switch in the header)
- Contact details, booking links, Vault checkout URL, images, routes: `src/data/site.ts`
- Insights articles: `src/data/articles.ts` (write `body`, set `published: true` to publish)
- Per-page SEO and structured data: `src/seo.ts`
- Design tokens: `src/style.css`; implementation rules in `DESIGN.md`
- Shared components: `src/components/layout`, `src/components/sections` and `src/components/ui`
- File-based routes: `src/pages`
- Reusable page compositions: `src/views`
- Nuxt plugins: `src/plugins`
- Server-rendered sitemap and robots endpoints: `server/routes`
- Cloudflare Pages/Nitro settings: `nuxt.config.ts` and `wrangler.toml`

## Connecting booking and checkout
Every CTA opens WhatsApp with a message prefilled for its intent. To use a booking tool or a store instead, paste URLs into `bookingLinks` and `vaultCheckoutUrl` in `src/data/site.ts`.

## Change workflow

1. Read the relevant project standard above before changing UI or copy.
2. Reuse existing shared components and tokens.
3. Keep EN and ID content shape-compatible.
4. Update file routes, metadata, sitemap behavior and article publishing state together.
5. Run `npm run build` before delivery.

## Cloudflare Pages

Use `npm run build` as the build command and `dist` as the build output directory. The Nuxt Nitro preset generates both the Pages assets and the SSR `_worker.js` in that directory.

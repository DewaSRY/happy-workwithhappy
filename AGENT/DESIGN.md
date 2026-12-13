# Design instructions for coding agents

The original blush-pink system is retired. Before changing this website:

1. Read `/BRAND.md` for positioning, voice, offer and CTA rules.
2. Read `/DESIGN.md` for tokens, component contracts, layout, accessibility and motion.
3. Read `/CONTENT.md` for localization, media, route, article and SEO requirements.

Implementation constraints:

- Reuse `src/components` before creating new UI patterns.
- Use `src/style.css` tokens; do not introduce new brand colours, type scales or spacing values locally.
- Keep `src/i18n/en.ts` and `src/i18n/id.ts` shape-compatible.
- Keep shared CTA intent and destinations in `src/data/site.ts`.
- Add public routes through Nuxt file-based routing in `src/pages`.
- Keep reusable page compositions in `src/views`; do not make them extra routes.
- Preserve one H1, semantic navigation, keyboard support and reduced-motion behavior.
- Keep browser-only APIs in client lifecycle hooks/plugins or guarded by `import.meta.client`.
- Update `src/seo.ts` for new or materially changed public pages and articles.
- Run `npm run build` after code or content changes.

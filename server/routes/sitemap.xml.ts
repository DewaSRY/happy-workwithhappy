import { publishedArticles } from '~/data/articles'
import { routes, SITE_URL } from '~/data/site'

type Entry = { path: string; lastmod?: string }

export default defineEventHandler((event) => {
  const articles = publishedArticles()
  const entries: Entry[] = [
    { path: routes.home },
    { path: routes.services },
    { path: routes.va },
    { path: routes.jakarta },
    { path: routes.b2b },
    { path: routes.bahasa },
    // The hub only lists drafts until the first article is out, so it waits too.
    ...(articles.length ? [{ path: routes.insights }] : []),
    ...articles.map((a) => ({ path: `${routes.insights}/${a.slug}`, lastmod: a.dateModified ?? a.datePublished })),
    { path: routes.vault },
    { path: routes.about },
    { path: routes.contact },
  ]

  setHeader(event, 'content-type', 'application/xml; charset=utf-8')
  // `lastmod` appears only where we know the real date. A date that is always "today" teaches Google to ignore it.
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.map((e) => `  <url><loc>${SITE_URL}${e.path}</loc>${e.lastmod ? `<lastmod>${e.lastmod}</lastmod>` : ''}</url>`).join('\n')}
</urlset>
`
})

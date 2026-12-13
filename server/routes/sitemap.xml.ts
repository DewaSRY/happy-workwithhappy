import { articles } from '~/data/articles'
import { routes, SITE_URL } from '~/data/site'

export default defineEventHandler((event) => {
  const indexable = [
    routes.home,
    routes.services,
    routes.va,
    routes.b2b,
    routes.bahasa,
    routes.insights,
    ...articles.filter((article) => article.published).map((article) => `${routes.insights}/${article.slug}`),
    routes.vault,
    routes.about,
    routes.contact,
  ]
  const today = new Date().toISOString().slice(0, 10)

  setHeader(event, 'content-type', 'application/xml; charset=utf-8')
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${indexable.map((path) => `  <url><loc>${SITE_URL}${path}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`
})

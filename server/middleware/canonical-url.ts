// One address per page. www, trailing slashes and capital letters all 301 to the canonical URL,
// so search engines never see the same page twice.
import { SITE_URL } from '~/data/site'

export default defineEventHandler((event) => {
  if (event.method !== 'GET' && event.method !== 'HEAD') return

  const { pathname, search, hostname } = getRequestURL(event)
  // Files and Nuxt internals keep their exact path.
  if (pathname.startsWith('/_') || pathname.startsWith('/api/') || /\.[a-z0-9]+$/i.test(pathname)) return

  // Collapsing leading slashes also stops "//other-site.com/" from becoming an off-site redirect.
  const clean = pathname.replace(/^[/\\]+/, '/').replace(/\/+$/, '').toLowerCase() || '/'
  const isWww = hostname === `www.${new URL(SITE_URL).hostname}`
  const path = clean === '/resources' ? '/resources/insights' : clean

  if (isWww || path !== pathname) {
    return sendRedirect(event, `${isWww ? SITE_URL : ''}${path}${search}`, 301)
  }
})

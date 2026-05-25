import { generateSitemap } from '@forge42/seo-tools/sitemap'
import { createDomain } from '@/utils/misc'
import { SITE_PAGES } from '@/config/site'
import type { Route } from '@/rr/features/marketing/seo/routes/+types/sitemap-pages'

/**
 * Sitemap de páginas públicas del sitio.
 * Las páginas se definen en app/config/site.ts → SITE_PAGES
 *
 * Ruta: /sitemap/es.xml
 */
export const loader = async ({ request }: Route.LoaderArgs) => {
	const domain = createDomain(request)

	const sitemap = generateSitemap(
		SITE_PAGES.map((page) => ({
			url: `${domain}${page.path}`,
			lastmod: page.lastmod,
			changefreq: page.changefreq,
			priority: page.priority,
		})),
	)

	return new Response(sitemap, {
		headers: {
			'Content-Type': 'application/xml; charset=utf-8',
			'Cache-Control': 'public, max-age=3600', // 1h cache
		},
	})
}

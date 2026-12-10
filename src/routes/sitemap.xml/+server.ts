import { site } from '$lib/config/site';
import { posts } from '$lib/config/blog';
import { staticPages } from '$lib/config/pages';

type SitemapEntry = { loc: string; lastmod: string };

/**
 * sitemap.xml — prerendered at build time. Lists the site's
 * canonical, indexable URLs. We omit /thanks (transactional),
 * /api/* (machine-only), and the redirect stubs (/the-boring-stuff,
 * /free-, the retired post slugs) so crawlers don't waste budget on them.
 *
 * Every URL carries a lastmod: static pages from the hand-maintained
 * dates in $lib/config/pages, /writing from the newest post, posts from
 * their `updated` frontmatter (falls back to `date`).
 *
 * Order mirrors the primary nav.
 */
export const prerender = true;

export const GET = async () => {
	const byPath = new Map(staticPages.map((p) => [p.path, p.modified]));
	const newestPost = posts.reduce((d, p) => (p.updated > d ? p.updated : d), '');
	const entry = (path: string, lastmod: string): SitemapEntry => ({
		loc: `${site.url}${path}`,
		lastmod
	});

	const urls: SitemapEntry[] = [
		entry('/', byPath.get('/')!),
		entry('/demos', byPath.get('/demos')!),
		entry('/about', byPath.get('/about')!),
		entry('/whats-included', byPath.get('/whats-included')!),
		entry('/pricing', byPath.get('/pricing')!),
		entry('/standards', byPath.get('/standards')!),
		entry('/free-resources', byPath.get('/free-resources')!),
		// The index changes whenever a post is added or updated.
		entry('/writing', newestPost),
		entry('/dental-website-review', byPath.get('/dental-website-review')!),
		entry('/dental-website-review/support', byPath.get('/dental-website-review/support')!),
		entry('/dental-website-review/privacy', byPath.get('/dental-website-review/privacy')!),
		entry('/dental-website-review/terms', byPath.get('/dental-website-review/terms')!),
		...posts.map((p) => entry(`/writing/${p.slug}`, p.updated))
	];

	const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u.loc}</loc><lastmod>${u.lastmod}</lastmod></url>`).join('\n')}
</urlset>
`;

	return new Response(body, {
		headers: {
			'Content-Type': 'application/xml; charset=utf-8',
			'Cache-Control': 'public, max-age=3600'
		}
	});
};

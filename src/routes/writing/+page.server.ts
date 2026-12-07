import { posts, pillars } from '$lib/config/blog';
import type { PostCard } from '$lib/config/blog';
import { postFacts } from '$lib/server/reading-time';
import { site } from '$lib/config/site';
import { breadcrumbSchema, webPageSchema } from '$lib/seo';

export const prerender = true;

const withMinutes = (list: typeof posts): PostCard[] =>
	list.map((p) => ({ ...p, minutes: postFacts(p.slug).minutes }));

/**
 * Server load so the reading estimates (which need every post's source)
 * are computed once at prerender and never bundled for the browser.
 */
export const load = () => ({
	title: 'Writing on dental websites and getting found — root.',
	description:
		'Long guides on dental websites and getting found on Google, kept current, and shorter notes on the web and running a one-person business.',
	jsonld: [
		webPageSchema({
			type: 'CollectionPage',
			path: '/writing',
			name: 'Writing',
			hasBreadcrumb: true
		}),
		breadcrumbSchema([{ name: 'Writing', path: '/writing' }]),
		// The visible post cards, as a list, so the index is a citable entity.
		{
			'@context': 'https://schema.org',
			'@type': 'ItemList',
			'@id': `${site.url}/writing#posts`,
			numberOfItems: posts.length,
			itemListElement: posts.map((p, i) => ({
				'@type': 'ListItem',
				position: i + 1,
				name: p.title,
				url: `${site.url}/writing/${p.slug}`
			}))
		}
	],
	pillars: withMinutes(pillars),
	posts: withMinutes(posts)
});

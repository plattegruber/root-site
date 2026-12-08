/**
 * Structured data (JSON-LD) builders.
 *
 * Search engines and AI assistants (which increasingly cite sources) lean
 * on Schema.org JSON-LD to understand who publishes a site and what each
 * page is. These helpers produce a small, valid `@graph`:
 *
 *   - a sitewide `Organization` + `Person` + `WebSite` + `Service` graph
 *     (emitted by the root layout on every page),
 *   - `Offer` nodes for the price, on the pages that show it,
 *   - a `WebPage` (or subtype) node per page,
 *   - an `Article` per blog post,
 *   - a `BreadcrumbList` for inner pages,
 *   - a `SoftwareApplication` per free tool.
 *
 * Nodes are linked by `@id` so the graph stays normalized — the Article's
 * author/publisher point at the same Organization node the layout emits,
 * carrying only a name and url alongside the `@id`.
 *
 * We model root. as an `Organization`, not `LocalBusiness`/`ProfessionalService`:
 *   - schema.org defines LocalBusiness as "a particular physical business or
 *     branch of an organization" (it is also a Place); root. is a remote
 *     service-area studio with no premises a customer visits, and the site
 *     shows no street address, hours or phone.
 *   - Google's Local business feature *requires* `address` ("the physical
 *     location of the business"), which we cannot fill truthfully.
 *   - `ProfessionalService` is deprecated on schema.org ("due to confusion
 *     with Service"). What it was meant to say is carried by the `Service`
 *     node below, which is what schema.org points to instead.
 * Where we are (Nebraska), whom we serve (US) and who runs it are expressed
 * with `location`, `areaServed` and `founder` on the Organization.
 */
import { site, pricing } from '$lib/config/site';
import type { Resource } from '$lib/config/resources';

/** Stable @id anchors for the sitewide nodes, referenced across the graph. */
export const ORG_ID = `${site.url}/#organization`;
export const WEBSITE_ID = `${site.url}/#website`;
export const PERSON_ID = `${site.url}/#founder`;
/** The one thing root. sells; defined sitewide, priced only where the price is on screen. */
export const SERVICE_ID = `${site.url}/#service`;

type JsonLdNode = Record<string, unknown>;

/**
 * Compact references that carry a name and url alongside the `@id`, so a
 * parser that reads one <script> block alone (most LLM tool-chains, some
 * validators) still sees who the author/publisher is. Same `@id`, so a
 * full graph parser merges them with the sitewide nodes.
 */
export const orgRef = (): JsonLdNode => ({
	'@type': 'Organization',
	'@id': ORG_ID,
	name: site.name,
	url: `${site.url}/`
});
export const personRef = (): JsonLdNode => ({
	'@type': 'Person',
	'@id': PERSON_ID,
	name: site.person.name,
	url: `${site.url}/about`
});

/**
 * The sitewide graph: who runs root., what the site is, and what it sells.
 * Emitted once, on every page, from the root layout.
 */
export function siteGraph(): JsonLdNode {
	return {
		'@context': 'https://schema.org',
		'@graph': [
			{
				'@type': 'Organization',
				'@id': ORG_ID,
				name: site.name,
				// Prose on the site says "root" without the period as often as "root.";
				// the third alias is the disambiguator used in listings ("root" +
				// dental otherwise resolves to dental practices named Root).
				alternateName: ['root.site', 'root', 'root dental web agency'],
				url: `${site.url}/`,
				description: site.description,
				email: site.email,
				contactPoint: {
					'@type': 'ContactPoint',
					contactType: 'customer service',
					email: site.email,
					url: `${site.url}/#contact`,
					areaServed: 'US',
					availableLanguage: 'en'
				},
				image: `${site.url}/og.png`,
				// TODO(owner): replace with a >=112x112 PNG of the wordmark once one
				// exists (static/logo.png); favicon.svg depends on a web font.
				logo: { '@type': 'ImageObject', url: `${site.url}/favicon.svg` },
				legalName: site.legal.entity,
				founder: { '@id': PERSON_ID },
				// root. is a service of the LLC; naming the parent keeps the entity
				// in the footer, the plugin terms and the schema consistent.
				parentOrganization: {
					'@type': 'Organization',
					name: site.legal.entity,
					url: site.legal.url
				},
				areaServed: { '@type': 'Country', name: 'United States' },
				// Where the studio is run from, as structured data as well as prose,
				// so assistants don't have to infer it from an image caption.
				location: {
					'@type': 'Place',
					name: `${site.person.location}, United States`,
					address: {
						'@type': 'PostalAddress',
						addressRegion: site.person.region,
						addressCountry: 'US'
					}
				},
				knowsAbout: [
					'Dental practice websites',
					'Google Business Profile management',
					'Local SEO for dental practices',
					'Web design',
					'Web development'
				],
				...(site.legal.sameAs.length ? { sameAs: [...site.legal.sameAs] } : {})
			},
			{
				'@type': 'Person',
				'@id': PERSON_ID,
				name: site.person.name,
				givenName: site.person.givenName,
				jobTitle: site.person.jobTitle,
				worksFor: { '@id': ORG_ID },
				url: `${site.url}/about`,
				...(site.about.photo.src ? { image: `${site.url}${site.about.photo.src}` } : {}),
				homeLocation: {
					'@type': 'Place',
					name: `${site.person.location}, United States`,
					address: {
						'@type': 'PostalAddress',
						addressRegion: site.person.region,
						addressCountry: 'US'
					}
				},
				...(site.person.sameAs.length ? { sameAs: [...site.person.sameAs] } : {})
			},
			{
				'@type': 'WebSite',
				'@id': WEBSITE_ID,
				url: `${site.url}/`,
				name: site.name,
				description: site.description,
				publisher: { '@id': ORG_ID },
				inLanguage: 'en-US'
			},
			{
				// What root. sells. No price here: the Offer nodes are emitted only on
				// the pages that show the price (home, /whats-included, the cost post).
				'@type': 'Service',
				'@id': SERVICE_ID,
				name: `${site.name} — website and Google presence for independent dental practices`,
				description: site.description,
				serviceType: [
					'Dental practice website design and build',
					'Website hosting and maintenance',
					'Google Business Profile management'
				],
				provider: { '@id': ORG_ID },
				areaServed: { '@type': 'Country', name: 'United States' },
				audience: {
					'@type': 'Audience',
					audienceType: 'Independent, dentist-owned dental practices'
				},
				url: `${site.url}/whats-included`
			}
		]
	};
}

/**
 * The visible price(s), as Offer nodes pointing at the sitewide Service.
 * Emit ONLY on pages that show the price on screen (home, /whats-included,
 * /pricing, /writing/what-root-costs); marking up a price a page does not
 * show is a Google structured-data policy violation. `path` is where the
 * Offer's `url` points: the home pricing section by default, or the page
 * itself when it is the pricing page.
 */
export function serviceOffersSchema(path = '/#pricing'): JsonLdNode[] {
	const monthly = (price: number, name: string, description: string): JsonLdNode => ({
		'@context': 'https://schema.org',
		'@type': 'Offer',
		name,
		description,
		itemOffered: { '@id': SERVICE_ID },
		offeredBy: { '@id': ORG_ID },
		price,
		priceCurrency: 'USD',
		priceSpecification: {
			'@type': 'UnitPriceSpecification',
			price,
			priceCurrency: 'USD',
			unitCode: 'MON',
			unitText: 'month',
			billingDuration: { '@type': 'QuantitativeValue', value: 1, unitCode: 'MON' }
		},
		eligibleRegion: { '@type': 'Country', name: 'United States' },
		availability: 'https://schema.org/InStock',
		url: `${site.url}${path}`
	});
	const offers = [
		monthly(
			pricing.monthly,
			`${site.name} — $${pricing.monthly} a month`,
			'One price. Everything included. No setup fee. No contract.'
		)
	];
	if (pricing.founding.active) {
		offers.push(
			monthly(
				pricing.founding.monthly,
				`Founding practices — $${pricing.founding.monthly} a month`,
				`The first ${pricing.founding.limit} practices get the complete service for $${pricing.founding.monthly} a month, for as long as they stay. Same service, no reduced tier.`
			)
		);
	}
	return offers;
}

/**
 * A page node for the page the graph is on. `type` picks the subtype;
 * `hasBreadcrumb` links the page's BreadcrumbList by its @id (see
 * breadcrumbSchema, which derives the same id from the leaf path).
 */
export function webPageSchema(opts: {
	type?: 'WebPage' | 'AboutPage' | 'CollectionPage' | 'ItemPage';
	path: string;
	name: string;
	description?: string;
	about?: JsonLdNode;
	mainEntity?: JsonLdNode;
	hasBreadcrumb?: boolean;
}): JsonLdNode {
	const url = `${site.url}${opts.path}`;
	return {
		'@context': 'https://schema.org',
		'@type': opts.type ?? 'WebPage',
		'@id': `${url}#webpage`,
		url,
		name: opts.name,
		...(opts.description ? { description: opts.description } : {}),
		isPartOf: { '@id': WEBSITE_ID },
		inLanguage: 'en-US',
		...(opts.about ? { about: opts.about } : {}),
		...(opts.mainEntity ? { mainEntity: opts.mainEntity } : {}),
		...(opts.hasBreadcrumb ? { breadcrumb: { '@id': `${url}#breadcrumb` } } : {})
	};
}

/** Minimal post shape needed to describe an Article (matches PostSummary). */
type ArticleInput = {
	title: string;
	excerpt: string;
	/** ISO day, e.g. "2026-05-15". */
	date: string;
	/** ISO day of the last substantive edit. */
	updated: string;
	slug: string;
	/** Header image path under static/, when the post has one. */
	image?: string;
};

/**
 * Article schema for a blog post. References the sitewide Organization as
 * publisher and the founder as author (name + url inline, same @id) so the
 * nodes resolve against the layout's graph and still read on their own.
 */
export function articleSchema(post: ArticleInput): JsonLdNode {
	const url = `${site.url}/writing/${post.slug}`;
	return {
		'@context': 'https://schema.org',
		'@type': 'Article',
		'@id': `${url}#article`,
		headline: post.title,
		description: post.excerpt,
		datePublished: post.date,
		dateModified: post.updated,
		author: personRef(),
		publisher: orgRef(),
		// Only a real header image. The brand card (/og.png) is a generic site
		// image; Google's Article and Discover guidance says not to use logos or
		// generic images here. Post images are 1200x630 by convention (blog.ts).
		...(post.image
			? {
					image: {
						'@type': 'ImageObject',
						url: `${site.url}${post.image}`,
						width: 1200,
						height: 630
					}
				}
			: {}),
		mainEntityOfPage: url,
		url,
		inLanguage: 'en-US',
		isPartOf: { '@id': WEBSITE_ID }
	};
}

/** A single question/answer pair, as authored in a post's `faq` frontmatter. */
export type FaqItem = { q: string; a: string };

/**
 * FAQPage schema: a machine-readable copy of a Q&A list the page renders.
 * Only ever called with the same array the page shows (the post page
 * renders `faq` as its "Questions" section; /whats-included renders
 * `buyingFaq`), so markup and visible text agree by construction. Google
 * shows no FAQ rich result any more (deprecated 2026-05-07); the value is
 * the faithful copy for assistants.
 */
export function faqSchema(faqs: FaqItem[]): JsonLdNode {
	return {
		'@context': 'https://schema.org',
		'@type': 'FAQPage',
		mainEntity: faqs.map((f) => ({
			'@type': 'Question',
			name: f.q,
			acceptedAnswer: { '@type': 'Answer', text: f.a }
		}))
	};
}

/**
 * BreadcrumbList for an inner page. `trail` is ordered root → leaf; pass
 * paths relative to the site root (the home crumb is added implicitly).
 * Carries a stable @id so the page node can reference it.
 */
export function breadcrumbSchema(trail: { name: string; path: string }[]): JsonLdNode {
	const items = [{ name: 'Home', path: '/' }, ...trail];
	const leaf = items[items.length - 1];
	return {
		'@context': 'https://schema.org',
		'@type': 'BreadcrumbList',
		'@id': `${site.url}${leaf.path}#breadcrumb`,
		itemListElement: items.map((item, i) => ({
			'@type': 'ListItem',
			position: i + 1,
			name: item.name,
			item: `${site.url}${item.path}`
		}))
	};
}

/**
 * SoftwareApplication schema for one of the free tools. Names root. as the
 * author so search and AI assistants attribute ProofQL and the ChatGPT
 * plugin to the same organization as the rest of the site, and marks the
 * tool free so "free dental website tools" queries can match it.
 *
 * A tool with its own page on this site (`page`) gets a stable @id there
 * and uses it as `url`; the external listing becomes `installUrl` + `sameAs`.
 */
export function softwareSchema(tool: Resource): JsonLdNode {
	const external = tool.href.startsWith('http');
	const ownPage = tool.page ? `${site.url}${tool.page}` : undefined;
	return {
		'@context': 'https://schema.org',
		'@type': 'SoftwareApplication',
		...(ownPage ? { '@id': `${ownPage}#app` } : {}),
		name: tool.name,
		description: tool.blurb,
		url: ownPage ?? (external ? tool.href : `${site.url}${tool.href}`),
		...(ownPage && external ? { installUrl: tool.href, sameAs: [tool.href] } : {}),
		applicationCategory: tool.category,
		operatingSystem: 'Web',
		isAccessibleForFree: true,
		offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' },
		author: orgRef(),
		creator: personRef()
	};
}

/**
 * DigitalDocument schema for the free guide. Same author and publisher as
 * everything else, marked free, pointing at the form that sends it and the
 * post that tells its story, so "free dental website guide" queries can
 * match it.
 */
export function documentSchema(doc: Resource): JsonLdNode {
	return {
		'@context': 'https://schema.org',
		'@type': 'DigitalDocument',
		name: doc.name,
		description: doc.blurb,
		// Where the guide is obtained (the email form), not the HTML post.
		url: `${site.url}/free-resources#${doc.id}`,
		mainEntityOfPage: `${site.url}${doc.href}`,
		encodingFormat: 'application/pdf',
		isAccessibleForFree: true,
		offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' },
		author: personRef(),
		publisher: orgRef(),
		inLanguage: 'en-US'
	};
}

/**
 * Serialize a JSON-LD object into a ready-to-inject <script> tag. The `<`
 * escape prevents a `</script>` sequence inside string values from
 * breaking out of the tag — the one XSS/parse footgun of inline JSON-LD.
 * Rendered via {@html} inside <svelte:head>.
 */
export function jsonLdScript(data: JsonLdNode): string {
	const json = JSON.stringify(data).replace(/</g, '\\u003c');
	return `<script type="application/ld+json">${json}</scr` + `ipt>`;
}

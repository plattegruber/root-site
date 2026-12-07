import { site } from '$lib/config/site';
import { articleSchema, breadcrumbSchema, faqSchema, serviceOffersSchema } from '$lib/seo';
import type { PostMetadata } from '$lib/config/blog';
import type { PageLoad } from './$types';

export const prerender = true;

/**
 * Universal load: the post summary arrives from +page.server.ts (which
 * also owns `entries`); this file only pulls in the compiled body for the
 * one post being rendered, so each post is its own lazy chunk.
 */
export const load: PageLoad = async ({ data }) => {
	const { post } = data;

	const mod = await import(`$lib/content/writing/${post.slug}.md`);
	const { faq } = mod.metadata as PostMetadata;

	return {
		...data,
		title: `${post.title} — root.`,
		description: post.excerpt,
		canonical: `${site.url}/writing/${post.slug}`,
		// Mark this as an article so the layout emits og:type=article with
		// published-time/author, plus Article + breadcrumb JSON-LD.
		ogType: 'article',
		publishedTime: post.date,
		modifiedTime: post.updated,
		// A post with a header image uses it as the social card too.
		...(post.image ? { ogImage: post.image } : {}),
		ogImageAlt: post.imageAlt ?? post.title,
		jsonld: [
			articleSchema(post),
			breadcrumbSchema([
				{ name: 'Writing', path: '/writing' },
				{ name: post.title, path: `/writing/${post.slug}` }
			]),
			// FAQPage is a machine-readable copy of the Questions section
			// rendered under the body; Google shows no FAQ rich result
			// (deprecated 2026-05-07).
			...(faq?.length ? [faqSchema(faq)] : []),
			// The one post that shows the price on screen.
			...(post.slug === 'what-root-costs' ? serviceOffersSchema() : [])
		],
		// The same Q&A the FAQPage block describes, so markup and page agree.
		faq: faq ?? [],
		Body: mod.default as typeof mod.default
	};
};

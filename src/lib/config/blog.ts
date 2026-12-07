import type { Component } from 'svelte';
import type { FaqItem } from '$lib/seo';

/**
 * Editorial posts for /writing — backed by Markdown via mdsvex.
 *
 * Files live in src/lib/content/writing/<slug>.md. Each must have YAML
 * frontmatter:
 *   ---
 *   title: ...
 *   date: YYYY-MM-DD
 *   excerpt: ...
 *   draft: true   # optional — hides from production builds
 *   ---
 *
 * We resolve the glob at module load time, parse the metadata, and
 * expose a stable, date-sorted list. Adding a new post is one
 * file — no manual index, no slug list.
 */

/**
 * YAML may parse `date: 2026-05-15` as a Date object instead of a string;
 * we accept either and normalize when reading.
 */
export type PostMetadata = {
	title: string;
	date: string | Date;
	excerpt: string;
	/**
	 * Optional last-substantive-edit date. Becomes `dateModified` in the
	 * Article schema and `lastmod` in the sitemap, so a corrected post
	 * signals freshness without lying about when it was published.
	 */
	updated?: string | Date;
	draft?: boolean;
	/**
	 * Optional header image, as a path under static/ (e.g.
	 * `/writing/proofql.png`), 1200×630 so it doubles as the post's
	 * og:image. Rendered above the body by the [slug] page. `imageAlt`
	 * describes it for screen readers and social cards.
	 */
	image?: string;
	imageAlt?: string;
	/**
	 * Optional Q&A pairs. When present, the [slug] page renders them as a
	 * "Questions" section under the body and emits the same pairs as
	 * FAQPage JSON-LD alongside the Article schema. Read from the
	 * lazily-imported post module on the detail route.
	 */
	faq?: FaqItem[];
	/**
	 * True for the long, kept-current guides. Pillar posts lead the
	 * /writing index as cards, carry a "Pillar guide" badge, get a table
	 * of contents, and are what other posts fall back to as related
	 * reading. Four or five at a time is the right number.
	 */
	pillar?: boolean;
	/**
	 * Optional slugs of posts to show as "Keep reading" at the end. When
	 * absent, the post page falls back to the other pillar guides.
	 */
	related?: string[];
};

export type PostModule = {
	default: Component;
	metadata: PostMetadata;
};

export type PostSummary = Omit<PostMetadata, 'date' | 'updated'> & {
	slug: string;
	date: string;
	dateDisplay: string;
	/** ISO day of the last substantive edit; equals `date` if never updated. */
	updated: string;
	updatedDisplay: string;
};

/**
 * Eager glob of the `metadata` export only — bundles the frontmatter
 * directly into the dependent modules (the writing index, the sitemap,
 * the [slug] route's universal load) without the compiled post bodies.
 * The body is lazy-loaded per-route by the [slug] page
 * (`import(\`$lib/content/writing/${slug}.md\`)`), one chunk per post.
 */
const modules = import.meta.glob<PostMetadata>('$lib/content/writing/*.md', {
	eager: true,
	import: 'metadata'
});

function slugFromPath(path: string): string {
	const match = path.match(/\/([^/]+)\.md$/);
	if (!match) throw new Error(`Unexpected post path: ${path}`);
	return match[1];
}

const DATE_FMT = new Intl.DateTimeFormat('en-US', {
	year: 'numeric',
	month: 'long',
	day: 'numeric'
});

function toIsoDate(input: string | Date): string {
	if (input instanceof Date) return input.toISOString().slice(0, 10);
	// String can be either YYYY-MM-DD or a full ISO timestamp.
	return input.length > 10 ? input.slice(0, 10) : input;
}

function formatDate(isoDay: string): string {
	// Parse as UTC noon so timezone never shifts the displayed day.
	const d = new Date(`${isoDay}T12:00:00Z`);
	return DATE_FMT.format(d);
}

export const posts: PostSummary[] = Object.entries(modules)
	.map(([path, meta]) => {
		const date = toIsoDate(meta.date);
		const updated = meta.updated ? toIsoDate(meta.updated) : date;
		return {
			...meta,
			slug: slugFromPath(path),
			date,
			dateDisplay: formatDate(date),
			updated,
			updatedDisplay: formatDate(updated)
		};
	})
	.filter((p) => !p.draft || import.meta.env.DEV)
	.sort((a, b) => (a.date < b.date ? 1 : -1));

export const postSlugs = posts.map((p) => p.slug);

/** The pillar guides, newest first. */
export const pillars = posts.filter((p) => p.pillar);

/**
 * A post as the index and the post page show it: the summary plus the
 * build-time reading estimate from src/lib/server/reading-time.ts.
 */
export type PostCard = PostSummary & { minutes: number };

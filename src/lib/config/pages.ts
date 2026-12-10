/**
 * Static pages and the day their content last changed in a way a reader
 * could notice (copy, price, a section added or removed). Edit by hand
 * with the change; never derive it from the build or from git. Feeds the
 * sitemap <lastmod> and the visible "Last updated" line on the plugin's
 * legal pages, so the two cannot drift. Not a content change: typos, CSS,
 * template refactors, the copyright year.
 *
 * Google uses lastmod only while it stays "consistently and verifiably
 * accurate", and scripts/indexnow.mjs re-announces a URL when this value
 * moves, so a date that changes without a content change costs twice.
 *
 * /writing is not listed: the index changes whenever a post is added or
 * updated, so the sitemap takes the newest post's `updated` for it.
 *
 * Seed values are the last content commit per route (git history, read
 * 2026-12-06); the home, /demos, /about, /whats-included, /free-resources
 * and /dental-website-review dates were then bumped to the AEO pass that
 * changed their titles, descriptions, structured data and copy.
 */
export const staticPages = [
	{ path: '/', modified: '2026-12-06' },
	{ path: '/demos', modified: '2026-12-06' },
	{ path: '/about', modified: '2026-12-06' },
	{ path: '/whats-included', modified: '2026-12-06' },
	{ path: '/pricing', modified: '2026-12-07' },
	{ path: '/standards', modified: '2026-12-10' },
	{ path: '/free-resources', modified: '2026-12-06' },
	{ path: '/dental-website-review', modified: '2026-12-06' },
	{ path: '/dental-website-review/support', modified: '2026-10-27' },
	{ path: '/dental-website-review/privacy', modified: '2026-11-10' },
	{ path: '/dental-website-review/terms', modified: '2026-10-27' }
] as const;

export type StaticPagePath = (typeof staticPages)[number]['path'];

/** ISO day a static page's content last changed. */
export const pageModified = (path: StaticPagePath): string =>
	staticPages.find((p) => p.path === path)!.modified;

const DATE_FMT = new Intl.DateTimeFormat('en-US', {
	year: 'numeric',
	month: 'long',
	day: 'numeric'
});

/**
 * The same date as `{ iso, display }` for a visible "Last updated" line.
 * Parsed as UTC noon so the timezone never shifts the displayed day.
 */
export const pageUpdated = (path: StaticPagePath): { iso: string; display: string } => {
	const iso = pageModified(path);
	return { iso, display: DATE_FMT.format(new Date(`${iso}T12:00:00Z`)) };
};

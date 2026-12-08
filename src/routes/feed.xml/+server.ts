import { site } from '$lib/config/site';
import { posts } from '$lib/config/blog';

/**
 * feed.xml — RSS 2.0 for the writing, prerendered at build time. Feed
 * readers, aggregators and some crawlers discover new posts here faster
 * than through the sitemap. Linked from the root layout's <head>.
 */
export const prerender = true;

const escape = (s: string) =>
	s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const rfc822 = (iso: string) => new Date(`${iso}T12:00:00Z`).toUTCString();

export const GET = async () => {
	const items = posts
		.map(
			(p) => `    <item>
      <title>${escape(p.title)}</title>
      <link>${site.url}/writing/${p.slug}</link>
      <guid isPermaLink="true">${site.url}/writing/${p.slug}</guid>
      <pubDate>${rfc822(p.date)}</pubDate>
      <description>${escape(p.excerpt)}</description>
      <author>${site.email} (${site.author})</author>
    </item>`
		)
		.join('\n');

	const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escape(site.name)} — Writing</title>
    <link>${site.url}/writing</link>
    <atom:link href="${site.url}/feed.xml" rel="self" type="application/rss+xml" />
    <description>${escape('Guides on dental websites and getting found on Google, from root., the dental web agency for solo practices.')}</description>
    <language>en-us</language>
    <lastBuildDate>${rfc822(posts[0]?.updated ?? posts[0]?.date ?? '2026-12-07')}</lastBuildDate>
${items}
  </channel>
</rss>
`;

	return new Response(body, {
		headers: {
			'Content-Type': 'application/rss+xml; charset=utf-8',
			'Cache-Control': 'public, max-age=3600'
		}
	});
};

import { error } from '@sveltejs/kit';
import { posts, pillars } from '$lib/config/blog';
import type { PostCard } from '$lib/config/blog';
import { postFacts } from '$lib/server/reading-time';
import type { PageServerLoad } from './$types';

/**
 * The parts of a post page that need the post list or the Markdown
 * source: the post summary itself, reading time, the h2 list for the
 * contents box, and what to read next. Keeping the list lookup here (and
 * `entries` with it) means $lib/config/blog is never imported by browser
 * code, so the client bundle for this route holds one lazy chunk per post
 * body and nothing else. The universal load in +page.ts adds the rendered
 * body and the per-page metadata.
 */

/** Tell the prerenderer every slug so each post page generates at build time. */
export const entries = () => posts.map((p) => ({ slug: p.slug }));

export const load: PageServerLoad = ({ params }) => {
	const post = posts.find((p) => p.slug === params.slug);
	if (!post) error(404, 'Post not found');

	const { minutes, headings } = postFacts(post.slug);

	// Keep reading: the author's picks, else the other pillar guides,
	// topped up with the newest posts. Never the post itself, never a repeat.
	const picks = (post.related ?? [])
		.map((slug) => posts.find((p) => p.slug === slug))
		.filter((p): p is (typeof posts)[number] => Boolean(p));
	const pool = [...picks, ...pillars, ...posts];
	const seen = new Set<string>([post.slug]);
	const related: PostCard[] = [];
	for (const p of pool) {
		if (seen.has(p.slug)) continue;
		seen.add(p.slug);
		related.push({ ...p, minutes: postFacts(p.slug).minutes });
		if (related.length === 3) break;
	}

	return { post, minutes, headings, related };
};

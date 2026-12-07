import { redirect } from '@sveltejs/kit';

/**
 * The May 2026 note on slow dental sites was superseded by the longer
 * /writing/why-your-dental-website-is-slow (retired 2026-12). Static routes
 * win over `[slug]`, so this shadows the dynamic post route for exactly
 * this path.
 *
 * Prerendering the redirect makes adapter-cloudflare write it into
 * `_redirects`, so the asset layer serves the 301 without a Worker.
 */
export const prerender = true;

export const load = () => {
	redirect(301, '/writing/why-your-dental-website-is-slow');
};

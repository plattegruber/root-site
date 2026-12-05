import { redirect } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

// Dental Website Review used to be called Dental Website Doctor, and the
// old URL is still linked from plugin directories. Send it, any subpage and
// its campaign parameters to the current name.
export const prerender = false;

export const GET: RequestHandler = ({ params, url }) => {
	const rest = params.rest ? `/${params.rest}` : '';
	redirect(308, `/dental-website-review${rest}${url.search}`);
};

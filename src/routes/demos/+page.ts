import { demos } from '$lib/config/demos';
import { breadcrumbSchema, webPageSchema } from '$lib/seo';

export const prerender = true;

export const load = () => ({
	title: 'Example dental practice websites — root.',
	description:
		'Two complete example sites for independent dental practices, built by root. end to end: Stillwater Dental (family dentistry) and Treehouse Pediatric Dentistry. Click around and see what yours would feel like.',
	jsonld: [
		webPageSchema({ type: 'CollectionPage', path: '/demos', name: 'Demos', hasBreadcrumb: true }),
		breadcrumbSchema([{ name: 'Demos', path: '/demos' }])
	],
	demos
});

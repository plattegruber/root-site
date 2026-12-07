import { guide } from '$lib/config/guide';
import { resources } from '$lib/config/resources';
import { breadcrumbSchema, documentSchema, softwareSchema, webPageSchema } from '$lib/seo';

export const prerender = true;

export const load = () => ({
	title: 'Free resources for dental practice websites — root.',
	description: `A free ${guide.pages}-page guide to whether your dental website is doing its job, plus two free tools root built for its dental clients: ProofQL and Dental Website Review for ChatGPT.`,
	jsonld: [
		webPageSchema({
			type: 'CollectionPage',
			path: '/free-resources',
			name: 'Free resources',
			hasBreadcrumb: true
		}),
		breadcrumbSchema([{ name: 'Free resources', path: '/free-resources' }]),
		...resources.map((r) => (r.form === 'guide' ? documentSchema(r) : softwareSchema(r)))
	],
	resources
});

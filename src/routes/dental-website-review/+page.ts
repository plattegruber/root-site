import { breadcrumbSchema, softwareSchema, webPageSchema } from '$lib/seo';
import { resources } from '$lib/config/resources';
import { site } from '$lib/config/site';

export const prerender = true;

const app = resources.find((r) => r.id === 'dental-website-review');
if (!app) throw new Error('resources.ts has no entry with id "dental-website-review"');

export const load = () => ({
	title: 'Dental Website Review for ChatGPT — root.',
	description:
		'A free ChatGPT plugin from root. that reviews a dental practice website the way patients use it: calling, booking, cost, emergencies and the dentist, on a real phone.',
	canonical: `${site.url}/dental-website-review`,
	// The app's own page carries its SoftwareApplication node (stable @id
	// here; /free-resources emits the same node, same @id).
	jsonld: [
		webPageSchema({
			path: '/dental-website-review',
			name: 'Dental Website Review',
			about: { '@id': `${site.url}/dental-website-review#app` },
			hasBreadcrumb: true
		}),
		breadcrumbSchema([{ name: 'Dental Website Review', path: '/dental-website-review' }]),
		softwareSchema(app)
	]
});

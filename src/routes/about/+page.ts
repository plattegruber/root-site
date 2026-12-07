import { breadcrumbSchema, webPageSchema, PERSON_ID } from '$lib/seo';
import { site } from '$lib/config/site';

export const prerender = true;

export const load = () => ({
	title: `About ${site.person.name} — root.`,
	description: `${site.person.name} builds and looks after every root site from ${site.person.location}. One person, independent dental practices only, no agency middlemen.`,
	jsonld: [
		// Marks this page as being about the founder node the layout emits.
		webPageSchema({
			type: 'AboutPage',
			path: '/about',
			name: `About ${site.person.name}`,
			mainEntity: { '@id': PERSON_ID },
			hasBreadcrumb: true
		}),
		breadcrumbSchema([{ name: 'About', path: '/about' }])
	]
});

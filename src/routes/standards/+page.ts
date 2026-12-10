import { breadcrumbSchema, webPageSchema, SERVICE_ID } from '$lib/seo';
import { thresholds } from '$lib/config/standards';
import report from '$lib/data/standards-report.json';

export const prerender = true;

const checkedOn = report.generatedAt.slice(0, 10);

export const load = () => ({
	title:
		'The root standard — what every dental website we look after has to meet, checked and published',
	description: `Every root site is held to a published standard: Largest Contentful Paint under ${thresholds.lcpSeconds} s on a slow 4G phone, a Lighthouse accessibility score of ${thresholds.accessibility}, HTTPS with HSTS and security headers, valid structured data on every page, no dead links, no WordPress, no accessibility widgets. The latest results for every site, with the date, are on this page (last run ${checkedOn}).`,
	jsonld: [
		webPageSchema({
			path: '/standards',
			name: 'The root standard',
			about: { '@id': SERVICE_ID },
			hasBreadcrumb: true
		}),
		breadcrumbSchema([{ name: 'Standards', path: '/standards' }])
	]
});

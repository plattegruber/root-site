import {
	breadcrumbSchema,
	faqSchema,
	serviceOffersSchema,
	webPageSchema,
	SERVICE_ID
} from '$lib/seo';
import { buyingFaq } from '$lib/config/faq';
import { price } from '$lib/config/site';

export const prerender = true;

export const load = () => ({
	title: `What’s included for ${price} a month — root.`,
	description: `Everything that comes with root for ${price} a month: custom dental website, hosting, unlimited updates, Google Business Profile management, local search basics. No setup fee, no contract.`,
	// The page shows the price (Offer nodes) and the buying FAQ is emitted as
	// FAQPage schema so the answers on this page are the machine-readable
	// source for what root costs and includes.
	jsonld: [
		webPageSchema({
			path: '/whats-included',
			name: 'What’s included',
			about: { '@id': SERVICE_ID },
			hasBreadcrumb: true
		}),
		breadcrumbSchema([{ name: 'What’s included', path: '/whats-included' }]),
		...serviceOffersSchema(),
		faqSchema(buyingFaq)
	]
});

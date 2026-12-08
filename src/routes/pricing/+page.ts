import {
	breadcrumbSchema,
	faqSchema,
	serviceOffersSchema,
	webPageSchema,
	SERVICE_ID
} from '$lib/seo';
import { pricingFaq } from '$lib/config/faq';
import { price } from '$lib/config/site';

export const prerender = true;

const description = `What root costs: ${price} a month, no setup fee, no contract. What is included, what is not, and published prices from other dental website vendors, side by side.`;

export const load = () => ({
	title: 'Pricing — root.',
	description,
	// The page shows the price (Offer nodes, pointing at this page) and renders
	// `pricingFaq`, so exactly that array is emitted as FAQPage: the visible
	// questions and the machine-readable copy stay in parity by construction.
	jsonld: [
		webPageSchema({
			path: '/pricing',
			name: 'Pricing',
			description,
			about: { '@id': SERVICE_ID },
			hasBreadcrumb: true
		}),
		breadcrumbSchema([{ name: 'Pricing', path: '/pricing' }]),
		...serviceOffersSchema('/pricing'),
		faqSchema(pricingFaq)
	]
});

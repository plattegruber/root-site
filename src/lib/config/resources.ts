/**
 * Free resources — the guide root hands new clients, and tools root built
 * for its own dental clients and then released on their own. Single source
 * of truth for the /free-resources page and its structured data.
 *
 * The pitch of that page is deliberate: each entry is a piece of how root
 * builds and reviews practice websites that turned out to stand on its
 * own. The parts that only work together stay in the monthly service, so
 * the page is a sample of the work, not the work.
 *
 * Each tool gets a full feature section: a rendered mockup (see
 * scripts/resource-images/), a one-line tagline, the blurb, and three or
 * four concrete `details` that show what it actually does. Adding a tool
 * is one entry here plus one HTML card for its image. Flip `status` to
 * 'live' (and point `href` at the real thing) the day it ships.
 */
import { guide } from './guide';

export type Resource = {
	/** URL-safe id, used for the in-page anchor and the image file name. */
	id: string;
	/** Name as it appears on the tool itself. */
	name: string;
	/** Short kicker line, e.g. "Free ChatGPT plugin". */
	kind: string;
	/** Optional qualifier shown after the name in the heading, in a lighter tone, e.g. "for ChatGPT". Not part of the tool's name. */
	nameSuffix?: string;
	/** One line under the name: the promise, in plain words. */
	tagline: string;
	/** Two or three sentences: what it does and where it came from. */
	blurb: string;
	/** Three or four specifics. Each one should be something a competitor's list wouldn't say. */
	details: string[];
	/** Rendered mockup under static/resources/, 3:2. */
	image: { src: string; alt: string; width: number; height: number };
	/** Where the name links. Internal paths stay in-tab; full URLs open a new tab. */
	href: string;
	/** Button label for `href`. */
	cta: string;
	/** 'soon' renders a status pill and a secondary button instead of the primary one. */
	status: 'live' | 'soon';
	/** Status wording when `status` is 'soon'. */
	statusLabel?: string;
	/** Optional second link under the buttons (an announcement, a guide). */
	more?: { label: string; href: string };
	/**
	 * The tool's own page on this site, when it has one. Gives the
	 * SoftwareApplication node a stable @id there and makes it the node's
	 * `url`; an external `href` then becomes `installUrl`.
	 */
	page?: string;
	/** Schema.org applicationCategory for the SoftwareApplication node. Absent for the guide. */
	category?: string;
	/**
	 * 'guide' swaps the button for the email form that sends the guide PDF
	 * (see $lib/components/guide), and swaps the SoftwareApplication schema
	 * for a DigitalDocument one. `href` then only feeds the schema.
	 */
	form?: 'guide';
};

export const resources: Resource[] = [
	{
		id: guide.id,
		name: guide.title,
		kind: `Free PDF guide · ${guide.pages} pages`,
		tagline:
			'Five checks you can run on your phone tonight, and the deeper guide for when you want to go further.',
		blurb:
			'The test we run on every site we build or review, written down so you can run it yourself. It opens with a patient whose tooth hurts at 9 p.m., follows them through our own demo practice before and after a fix, and ends with a worksheet for the one finding you choose to act on.',
		details: [
			'The ten-minute version: five checks, phone in hand. Call, after hours, booking, first visit, cost.',
			'A worked example on a real site: the finding, the fix, and the recheck at two phone sizes.',
			'The questions to ask a website provider, and what a good answer has to show.',
			'A fillable worksheet so one finding, one fix and one recheck stay together.'
		],
		image: {
			src: '/resources/dental-website-guide.webp',
			alt: 'Three pages of the guide fanned out: the dark cover reading “How to tell if your dental website is doing its job”, the five-check page, and the page that rechecks the Stillwater demo on a phone.',
			width: 2400,
			height: 1600
		},
		href: guide.post,
		cta: 'Send me the guide',
		status: 'live',
		more: { label: 'The story behind the guide', href: guide.post },
		form: 'guide'
	},
	{
		id: 'proofql',
		name: 'ProofQL',
		kind: 'Reviews, searched by meaning',
		tagline: 'The right review on the right page, in the customer’s own words.',
		blurb:
			'Bring your existing customer reviews and ProofQL finds the one that answers the question a visitor has right now. A nervous patient on a sedation page sees the review from another nervous patient, not “Great staff!”. Built for dental sites, open to any site with reviews.',
		details: [
			'Searches by meaning, not keywords. “Gentle with kids” finds the review that never used those words.',
			'Each page asks for the review it needs. A small widget or the API puts it there.',
			'Never rewrites a review. The words stay exactly as the customer wrote them.',
			'Free tier meant to be enough for a small business for good; a paid plan is announced but billing is not open yet.'
		],
		image: {
			src: '/resources/proofql.webp',
			alt: 'A sedation dentistry page showing one patient review, “I’ve always hated going to the dentist, but they explained everything and never made me feel rushed”, with a note that ProofQL matched it from 212 reviews for the search “scared of needles”.',
			width: 2400,
			height: 1600
		},
		href: 'https://proofql.dev',
		cta: 'Open ProofQL',
		status: 'live',
		more: { label: 'Why we built it', href: '/writing/introducing-proofql' },
		category: 'DeveloperApplication'
	},
	{
		id: 'dental-website-review',
		name: 'Dental Website Review',
		kind: 'Free ChatGPT plugin',
		nameSuffix: 'for ChatGPT',
		tagline:
			'Ask ChatGPT to read your website the way patients do, then tell you what to fix first.',
		blurb:
			'Ask ChatGPT to go through a dental practice’s website the way patients do, from someone in pain on a phone to someone checking insurance, and say what to fix first. It is the same framework we use on every site we build or review, and it costs nothing to run.',
		details: [
			'Reads the pages a patient would, starting with contact, new patients, emergency and insurance.',
			'Opens the site in a real phone-sized browser: is Call or Book on the first screen, and do the taps work.',
			'Flags advertising trackers on pages where patients type health or insurance details.',
			'Every finding names the page, quotes what it saw, and says whether it is a measurement or a judgment.'
		],
		image: {
			src: '/resources/dental-website-review.webp',
			alt: 'A ChatGPT conversation. The user asks for a review of brightsmiles.example; the reply lists three things to fix first, each tagged with the kind of patient it affects and the page it was found on.',
			width: 2400,
			height: 1600
		},
		href: 'https://chatgpt.com/plugins/plugin_asdk_app_6ae17d8d2e0c819192fcaad617d0d394',
		cta: 'Open in ChatGPT',
		status: 'live',
		more: { label: 'How the review works', href: '/dental-website-review' },
		page: '/dental-website-review',
		category: 'UtilitiesApplication'
	}
];

/**
 * The eight patients Dental Website Review walks a site as. Shown on the
 * resources page as the clearest proof that the review is opinionated
 * about dentistry rather than a generic SEO checker. Same eight as the
 * plugin's own guide, in plainer words.
 */
export const patients: { who: string; needs: string }[] = [
	{
		who: 'Someone in pain',
		needs: 'A number they can tap, and an emergency page that says what to do tonight.'
	},
	{
		who: 'A family choosing a dentist',
		needs: 'Reviews, the location, whether you take their insurance, and how to book.'
	},
	{
		who: 'A nervous patient',
		needs: 'The dentist’s face, and a calm explanation of what the first visit is like.'
	},
	{
		who: 'Someone considering cosmetic work',
		needs: 'Real before-and-after photos, and a page per service that ends with a next step.'
	},
	{
		who: 'Someone who wants to book now',
		needs: 'A Book button they can see on a phone without scrolling, and that actually works.'
	},
	{
		who: 'An older patient',
		needs: 'Readable type, real contrast, and the details on parking and getting in.'
	},
	{
		who: 'Someone checking insurance and cost',
		needs: 'Named plans, financing, and what happens if they have no insurance.'
	},
	{
		who: 'Someone who wants answers online',
		needs: 'Questions answered in plain language, and the hours where they expect them.'
	}
];

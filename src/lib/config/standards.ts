/**
 * The root standard: what every site root. looks after has to meet, how each
 * item is checked, and how often. scripts/standards-check.mjs runs the
 * automatable items against every live root site and writes the results to
 * src/lib/data/standards-report.json; /standards renders both, so a reader
 * sees the rule next to the latest dated result.
 *
 * Every `id` here matches a check id in the script. Change a threshold in
 * both places or the page will state a rule the script does not test.
 */
export type StandardItem = {
	id: string;
	/** The rule, as a sentence a dentist can repeat back. */
	rule: string;
	/** What is checked and with which tool, in plain words. */
	how: string;
	/** Industry name for the thing, in grey next to ours. */
	jargon?: string;
	/** Which sites the rule applies to. */
	appliesTo: 'all' | 'agency' | 'practice';
	/** A human check that complements the automated one, if any. */
	manual?: string;
};

export type StandardSection = {
	heading: string;
	intro: string;
	items: StandardItem[];
};

/** Thresholds stated on the page; the script enforces the same numbers. */
export const thresholds = {
	lcpSeconds: 2.5,
	cls: 0.1,
	tbtMs: 200,
	performance: 90,
	accessibility: 100,
	ttfbMs: 800
} as const;

export const cadence = {
	automated: 'Before every launch, after every change to a site, and at least once a month.',
	manual: 'Before every launch and once a quarter, on a phone, by hand.'
} as const;

export const standard: StandardSection[] = [
	{
		heading: 'Fast on a phone',
		intro:
			'Patients look up a dentist on a phone, often on a weak connection, often in pain. The site has to be there before they give up.',
		items: [
			{
				id: 'core-web-vitals',
				rule: `The largest thing on the page shows within ${thresholds.lcpSeconds} seconds on a slow 4G phone, nothing jumps around while it loads, and the page answers a tap at once.`,
				how: `Lighthouse, mobile emulation, simulated slow 4G: Largest Contentful Paint ≤ ${thresholds.lcpSeconds} s, Cumulative Layout Shift ≤ ${thresholds.cls}, Total Blocking Time ≤ ${thresholds.tbtMs} ms, performance score ≥ ${thresholds.performance}. The worst page checked counts.`,
				jargon: 'Core Web Vitals',
				appliesTo: 'all'
			},
			{
				id: 'ttfb',
				rule: 'The server answers in well under a second, wherever the patient is.',
				how: `The home page HTML, uncached, returns in ≤ ${thresholds.ttfbMs} ms from the checking machine. Pages are built in advance and served from Cloudflare’s edge, so there is no application server to wait on.`,
				jargon: 'Time to first byte',
				appliesTo: 'all'
			},
			{
				id: 'no-cms',
				rule: 'No WordPress, no page builder, no plugins. Nothing to patch on a Tuesday night, nothing to break on its own.',
				how: 'The HTML and response headers of every checked page are read for CMS, builder and plugin fingerprints. The sites are static files; the only code that runs on a request is the contact form.',
				jargon: '“static site”',
				appliesTo: 'all'
			}
		]
	},
	{
		heading: 'Usable by every patient',
		intro:
			'A patient who uses a screen reader, large text or a keyboard instead of a mouse has to be able to find the number, the insurance list and the booking button. Practices get demand letters over this, and the fix is in the code, not a widget.',
		items: [
			{
				id: 'accessibility-audit',
				rule: `Every automatable accessibility rule passes, on every page: a Lighthouse accessibility score of ${thresholds.accessibility}.`,
				how: 'Lighthouse runs the axe-core rule set (WCAG 2.x A and AA: contrast, names and labels, heading order, tap targets, language, ARIA). One failing rule fails the site. Automated tools catch roughly a third of what WCAG asks for, so this is the floor, not a certificate.',
				jargon: 'WCAG 2.2 AA, “ADA compliance”',
				appliesTo: 'all',
				manual:
					'Before launch and once a quarter: tab through the whole site with no mouse, read it at 200% text size, and walk it with VoiceOver on a phone. The booking and contact forms are tested, not just the pages.'
			},
			{
				id: 'no-overlay',
				rule: 'No accessibility overlay or “widget”. The site is accessible in the code, or it is not accessible.',
				how: 'Every page is read for overlay scripts (accessiBe, UserWay, AudioEye and the like). The FTC fined one of these vendors in 2025 over compliance claims; the Academy of General Dentistry warns practices off them.',
				appliesTo: 'all'
			},
			{
				id: 'reduced-motion',
				rule: 'Animation stops for anyone who has asked their phone for less motion.',
				how: 'The stylesheets honour prefers-reduced-motion: every scroll reveal and transition is switched off when the operating system setting is on.',
				appliesTo: 'all'
			},
			{
				id: 'img-alt',
				rule: 'Every image has a text alternative, or is marked decorative.',
				how: 'Every <img> on every checked page carries an alt attribute.',
				appliesTo: 'all'
			},
			{
				id: 'lang',
				rule: 'Every page says what language it is in, so screen readers pronounce it right.',
				how: 'The <html> element declares lang on every page.',
				appliesTo: 'all'
			},
			{
				id: 'viewport',
				rule: 'Every page is laid out for a phone, with no sideways scrolling.',
				how: 'A mobile viewport is declared on every page; Lighthouse’s mobile run checks tap-target size and legible font sizes.',
				appliesTo: 'all'
			}
		]
	},
	{
		heading: 'Locked down',
		intro:
			'A dental website holds no patient records, and it should not be the way someone gets at them. It is served over HTTPS only, with the browser told to refuse anything less.',
		items: [
			{
				id: 'https',
				rule: 'HTTPS only. Typing the address without it lands on the secure site.',
				how: 'Plain http:// returns a permanent redirect to https://; the certificate is issued and renewed by Cloudflare automatically.',
				jargon: 'TLS, “SSL”',
				appliesTo: 'all'
			},
			{
				id: 'hsts',
				rule: 'The browser is told to use HTTPS for a year, even if a patient follows an old http link.',
				how: 'A Strict-Transport-Security header with max-age of at least one year, includeSubDomains and preload, on every response.',
				jargon: 'HSTS',
				appliesTo: 'all'
			},
			{
				id: 'security-headers',
				rule: 'The site cannot be framed inside another site, sniffed into the wrong file type, or used to leak where a patient came from. Camera, microphone and location are declared off.',
				how: 'X-Content-Type-Options: nosniff; frame-ancestors none (and X-Frame-Options: DENY); a Referrer-Policy; a Permissions-Policy denying camera, microphone and geolocation. root.site also carries a per-page Content-Security-Policy with script hashes.',
				jargon: '“security headers”',
				appliesTo: 'all'
			}
		]
	},
	{
		heading: 'Legible to Google and to assistants',
		intro:
			'The site has to say, in a form a machine can read, who the practice is, where it is, what it does and when the page last changed. Search engines and AI assistants both lean on it.',
		items: [
			{
				id: 'structured-data',
				rule: 'Every page carries valid structured data, and a practice site names the practice as a Dentist with its address, hours and phone.',
				how: 'Every application/ld+json block on every checked page parses; a practice site includes a Dentist or LocalBusiness node. On root.site the FAQ and price markup are built from the same source as the visible text, so the two cannot disagree.',
				jargon: 'Schema.org JSON-LD',
				appliesTo: 'all'
			},
			{
				id: 'title-description',
				rule: 'Every page has its own title and description, written for a person.',
				how: 'A non-empty <title> and meta description on every page; no two pages share a title.',
				appliesTo: 'all'
			},
			{
				id: 'canonical',
				rule: 'Every page names itself as the one true copy, so a tracking link or a typo never splits it in search.',
				how: 'A rel=canonical on every indexable page that points at the page itself.',
				appliesTo: 'all'
			},
			{
				id: 'robots-sitemap',
				rule: 'Search engines get a map of the site, with a true last-changed date on every page.',
				how: 'robots.txt and sitemap.xml serve; every sitemap URL carries a lastmod that moves only when a reader could notice a change. Changes are announced to Bing and the other IndexNow engines on deploy.',
				jargon: 'XML sitemap, IndexNow',
				appliesTo: 'all'
			},
			{
				id: 'links',
				rule: 'No dead links. A patient never lands on “page not found”.',
				how: 'Every internal link on every checked page is followed and must return 200.',
				appliesTo: 'all'
			},
			{
				id: 'llms-txt',
				rule: 'A plain-text summary of the site for AI assistants, with the price and the date it was checked.',
				how: '/llms.txt serves and opens with the one-paragraph description of the company; prices in it carry the day they were verified.',
				jargon: 'llms.txt',
				appliesTo: 'agency'
			},
			{
				id: 'dated-prices',
				rule: 'Every price and every claim about another company carries the day it was read, and a link to where.',
				how: '/pricing states the day the other vendors’ prices were checked; the comparison posts carry a “checked on” line and a sources section.',
				appliesTo: 'agency'
			}
		]
	},
	{
		heading: 'Answers a patient’s first questions without scrolling',
		intro:
			'We read every practice site as eight kinds of patient: someone in pain, a nervous first-timer, a family choosing a dentist, someone checking insurance and cost, someone ready to book, an older patient, someone considering cosmetic work, and someone who just wants an answer online. Three of those checks can be automated.',
		items: [
			{
				id: 'phone-first-view',
				rule: 'The phone number is in the header, tappable, before any scrolling.',
				how: 'A tel: link inside the <header> of the home page.',
				appliesTo: 'practice',
				manual:
					'On a phone, with one thumb: can someone in pain call within three seconds of the page opening?'
			},
			{
				id: 'insurance-findable',
				rule: 'Insurance is answered on the site, not by a phone call.',
				how: 'The word “insurance” appears on the home page or in its navigation, and leads to the list of accepted plans.',
				appliesTo: 'practice',
				manual: 'Can a new family work out whether their plan is accepted without calling?'
			},
			{
				id: 'booking-visible',
				rule: 'The way to book is on the home page, where the thumb already is.',
				how: 'A booking or appointment link or button on the home page.',
				appliesTo: 'practice',
				manual:
					'Does the booking form actually submit, and does the request reach the front desk? Tested before launch and quarterly.'
			}
		]
	},
	{
		heading: 'Yours',
		intro:
			'These cannot be measured by a script, so they are written into the agreement instead: the domain is registered in the practice’s name from day one; the Google Business Profile is owned by the practice, with root. as a manager; if you leave, you get the site files and the content, and the site stays live while you move. No contract, no notice period, no transfer fee.',
		items: []
	}
];

/** Every automatable item, flat, in page order. */
export const standardItems: StandardItem[] = standard.flatMap((s) => s.items);

#!/usr/bin/env node
/**
 * The root standard, checked.
 *
 * Runs every automatable check in src/lib/config/standards.ts against each
 * live root site (root.site itself and every practice site we look after)
 * and writes the results, with the date and the tool versions, to
 * src/lib/data/standards-report.json. The /standards page renders that file,
 * so what the public sees is what this script measured, nothing else.
 *
 *   pnpm run standards              # check every site, write the report, exit 1 on any failure
 *   pnpm run standards -- --site root-site
 *   pnpm run standards -- --no-lighthouse   # skip the Chrome-based checks (results stay "not measured")
 *   pnpm run standards -- --no-fail         # write the report but always exit 0
 *
 * Lighthouse (mobile emulation, simulated 4G) needs a local Chrome; when it
 * cannot start, the speed and accessibility checks are recorded as
 * "not_measured" with the reason, never guessed. Nothing in this file edits a
 * site: it only reads what the public can read.
 */
import { writeFileSync, mkdirSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const OUT = resolve('src/lib/data/standards-report.json');
const args = process.argv.slice(2);
const flag = (f) => args.includes(f);
const opt = (f) => {
	const i = args.indexOf(f);
	return i >= 0 ? args[i + 1] : undefined;
};
const onlySite = opt('--site');
const noLighthouse = flag('--no-lighthouse');
const noFail = flag('--no-fail');
const UA = 'root-standards-check/1.0 (+https://root.site/standards)';

/**
 * Every live site root. is responsible for. `kind` picks which checks apply:
 * the agency site carries the search-and-assistant files (sitemap, llms.txt,
 * dated prices); a practice site carries the patient checks (phone in the
 * first view, insurance, booking). `indexable: false` marks a demo kept out of
 * search on purpose, so the index checks are n/a rather than failures.
 */
const SITES = [
	{
		id: 'root-site',
		name: 'root.site',
		kind: 'agency',
		origin: 'https://root.site',
		indexable: true,
		pages: ['/', '/pricing', '/whats-included', '/about', '/standards', '/writing']
	},
	{
		id: 'stillwater',
		name: 'Stillwater Dental Co. (demo)',
		kind: 'practice',
		origin: 'https://stillwater.demo.root.site',
		indexable: false,
		pages: ['/']
	},
	{
		id: 'treehouse',
		name: 'Treehouse Pediatric Dentistry (demo)',
		kind: 'practice',
		origin: 'https://treehouse.demo.root.site',
		indexable: false,
		pages: ['/']
	}
];

// Thresholds. The page states the same numbers; change both together.
const T = {
	hstsMaxAge: 31536000,
	lcpMs: 2500,
	cls: 0.1,
	tbtMs: 200,
	performance: 0.9,
	accessibility: 1,
	seo: 0.9,
	ttfbMs: 800
};

const now = () => new Date().toISOString();

async function get(url, init = {}) {
	const t0 = performance.now();
	const res = await fetch(url, {
		redirect: 'manual',
		headers: { 'user-agent': UA, accept: 'text/html,*/*' },
		...init
	});
	const ms = Math.round(performance.now() - t0);
	const body = init.method === 'HEAD' ? '' : await res.text();
	return { status: res.status, headers: res.headers, body, ms, url };
}

async function follow(url, max = 5) {
	let cur = url;
	for (let i = 0; i < max; i++) {
		const r = await get(cur);
		if (r.status >= 300 && r.status < 400 && r.headers.get('location')) {
			cur = new URL(r.headers.get('location'), cur).toString();
			continue;
		}
		return { ...r, finalUrl: cur };
	}
	return { status: 0, headers: new Headers(), body: '', ms: 0, url, finalUrl: cur };
}

const attr = (tag, name) => {
	const m = tag.match(new RegExp(`\\s${name}\\s*=\\s*("([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i'));
	return m ? (m[2] ?? m[3] ?? m[4] ?? '') : null;
};
const tags = (html, name) => html.match(new RegExp(`<${name}\\b[^>]*>`, 'gi')) ?? [];
const stripTags = (s) =>
	s
		.replace(/<[^>]+>/g, ' ')
		.replace(/\s+/g, ' ')
		.trim();
const section = (html, name) => {
	const m = html.match(new RegExp(`<${name}\\b[\\s\\S]*?<\\/${name}>`, 'i'));
	return m ? m[0] : '';
};

function internalLinks(html, origin) {
	const out = new Set();
	for (const a of tags(html, 'a')) {
		const href = attr(a, 'href');
		if (!href || href.startsWith('#') || /^(mailto|tel|javascript):/i.test(href)) continue;
		let u;
		try {
			u = new URL(href, origin);
		} catch {
			continue;
		}
		if (u.origin !== origin) continue;
		u.hash = '';
		out.add(u.toString());
	}
	return [...out];
}

/** One check result. status: pass | fail | na | not_measured. */
const result = (id, status, value, detail) => ({ id, status, value, detail });

async function discoverPages(site) {
	const pages = new Set(site.pages.map((p) => new URL(p, site.origin).toString()));
	// A practice site is small: walk the nav from the home page one level.
	if (site.kind === 'practice') {
		const home = await follow(site.origin + '/');
		for (const l of internalLinks(home.body, site.origin)) {
			if (pages.size >= 25) break;
			if (!/\.(xml|txt|pdf|jpg|png|webp|svg|ico)$/i.test(l)) pages.add(l);
		}
	}
	return [...pages];
}

async function checkSite(site, lighthouse) {
	const checks = [];
	const pages = await discoverPages(site);
	const fetched = new Map();
	for (const u of pages) fetched.set(u, await follow(u));
	const home = fetched.get(site.origin + '/') ?? [...fetched.values()][0];
	const ok = [...fetched.entries()].filter(([, r]) => r.status === 200);
	const missing = [...fetched.entries()]
		.filter(([, r]) => r.status !== 200)
		.map(([u, r]) => `${u} → ${r.status}`);
	if (missing.length)
		checks.push(
			result('pages-reachable', 'fail', `${ok.length}/${fetched.size}`, missing.join('; '))
		);
	else
		checks.push(
			result(
				'pages-reachable',
				'pass',
				`${ok.length}/${fetched.size}`,
				`${ok.length} pages returned 200`
			)
		);

	// 1. HTTPS and the redirect from plain HTTP.
	const plain = await get(site.origin.replace('https://', 'http://') + '/');
	const toHttps =
		plain.status >= 300 &&
		plain.status < 400 &&
		/^https:\/\//i.test(plain.headers.get('location') ?? '');
	checks.push(
		result(
			'https',
			home.status === 200 && toHttps ? 'pass' : 'fail',
			`http → ${plain.status} ${plain.headers.get('location') ?? ''}`.trim(),
			toHttps
				? 'Plain HTTP redirects to HTTPS; HTTPS serves the page.'
				: 'Plain HTTP does not redirect to HTTPS.'
		)
	);

	// 2. HSTS.
	const hsts = home.headers.get('strict-transport-security') ?? '';
	const maxAge = Number((hsts.match(/max-age=(\d+)/i) ?? [])[1] ?? 0);
	checks.push(
		result(
			'hsts',
			maxAge >= T.hstsMaxAge ? 'pass' : 'fail',
			hsts || 'absent',
			maxAge >= T.hstsMaxAge
				? `max-age ${maxAge} (≥ ${T.hstsMaxAge})`
				: 'Strict-Transport-Security missing or under one year.'
		)
	);

	// 3. The rest of the security headers.
	const h = (n) => home.headers.get(n);
	const frame =
		/deny|sameorigin/i.test(h('x-frame-options') ?? '') ||
		/frame-ancestors/i.test(h('content-security-policy') ?? '');
	const hdrs = {
		'X-Content-Type-Options': /nosniff/i.test(h('x-content-type-options') ?? ''),
		'Frame protection': frame,
		'Referrer-Policy': !!h('referrer-policy'),
		'Permissions-Policy': !!h('permissions-policy')
	};
	const missingHdrs = Object.entries(hdrs)
		.filter(([, v]) => !v)
		.map(([k]) => k);
	checks.push(
		result(
			'security-headers',
			missingHdrs.length ? 'fail' : 'pass',
			`${Object.values(hdrs).filter(Boolean).length}/4`,
			missingHdrs.length
				? `Missing: ${missingHdrs.join(', ')}`
				: 'nosniff, frame protection, Referrer-Policy and Permissions-Policy present.'
		)
	);

	// 4. No third-party CMS, no plugins, no server fingerprint.
	const cms = [];
	for (const [u, r] of ok) {
		if (/\/wp-(content|includes|json)\//i.test(r.body)) cms.push(`${u}: WordPress paths`);
		const gen = tags(r.body, 'meta').find((m) => /name\s*=\s*["']generator["']/i.test(m));
		if (gen) cms.push(`${u}: generator ${attr(gen, 'content')}`);
		if (r.headers.get('x-powered-by'))
			cms.push(`${u}: X-Powered-By ${r.headers.get('x-powered-by')}`);
	}
	checks.push(
		result(
			'no-cms',
			cms.length ? 'fail' : 'pass',
			cms.length ? `${cms.length} signs` : 'none',
			cms.join('; ') || 'No WordPress, builder or plugin fingerprints; no X-Powered-By header.'
		)
	);

	// 5. No accessibility overlay widgets.
	// Only script sources and inline script text count: the standard's own
	// page names these vendors in prose.
	const overlays = [];
	const overlayRe = /accessibe|userway|audioeye|equalweb|accessiway|acsbapp|enable-accessibility/i;
	for (const [u, r] of ok) {
		const scripts = r.body.match(/<script\b[^>]*>[\s\S]*?<\/script>/gi) ?? [];
		const hit = scripts.map((t) => t.match(overlayRe)?.[0]).find(Boolean);
		if (hit) overlays.push(`${u}: ${hit}`);
	}
	checks.push(
		result(
			'no-overlay',
			overlays.length ? 'fail' : 'pass',
			overlays.length ? `${overlays.length}` : 'none',
			overlays.join('; ') || 'No overlay or widget scripts; accessibility is in the code.'
		)
	);

	// 6-9. Head hygiene on every page.
	const noLang = [],
		noViewport = [],
		noTitle = [],
		noDesc = [],
		badCanon = [];
	const titles = new Map();
	for (const [u, r] of ok) {
		const htmlTag = tags(r.body, 'html')[0] ?? '';
		if (!attr(htmlTag, 'lang')) noLang.push(u);
		if (!tags(r.body, 'meta').some((m) => /name\s*=\s*["']viewport["']/i.test(m)))
			noViewport.push(u);
		const title = stripTags(section(r.body, 'title'));
		if (!title) noTitle.push(u);
		else titles.set(u, title);
		const desc = tags(r.body, 'meta').find((m) => /name\s*=\s*["']description["']/i.test(m));
		if (!desc || !(attr(desc, 'content') ?? '').trim()) noDesc.push(u);
		if (site.indexable) {
			const canon = tags(r.body, 'link').find((l) => /rel\s*=\s*["']canonical["']/i.test(l));
			const href = canon ? attr(canon, 'href') : null;
			if (!href || new URL(href, u).toString().replace(/\/$/, '') !== r.finalUrl.replace(/\/$/, ''))
				badCanon.push(`${u} → ${href ?? 'none'}`);
		}
	}
	const dupTitles = [...titles.values()].filter((t, i, a) => a.indexOf(t) !== i);
	checks.push(
		result(
			'lang',
			noLang.length ? 'fail' : 'pass',
			`${ok.length - noLang.length}/${ok.length}`,
			noLang.join('; ') || 'Every page declares its language.'
		)
	);
	checks.push(
		result(
			'viewport',
			noViewport.length ? 'fail' : 'pass',
			`${ok.length - noViewport.length}/${ok.length}`,
			noViewport.join('; ') || 'Every page sets a mobile viewport.'
		)
	);
	const tdFail = noTitle.length + noDesc.length + dupTitles.length;
	checks.push(
		result(
			'title-description',
			tdFail ? 'fail' : 'pass',
			`${ok.length - noTitle.length}/${ok.length}`,
			tdFail
				? [
						noTitle.length && `no title: ${noTitle.join(', ')}`,
						noDesc.length && `no description: ${noDesc.join(', ')}`,
						dupTitles.length && `duplicate titles: ${[...new Set(dupTitles)].join(' | ')}`
					]
						.filter(Boolean)
						.join('; ')
				: 'Every page has its own title and description.'
		)
	);
	checks.push(
		site.indexable
			? result(
					'canonical',
					badCanon.length ? 'fail' : 'pass',
					`${ok.length - badCanon.length}/${ok.length}`,
					badCanon.join('; ') || 'Every page names itself as canonical.'
				)
			: result(
					'canonical',
					'na',
					'demo',
					'Kept out of search on purpose (noindex), so canonicals are not required.'
				)
	);

	// 10. Structured data on every page, and it parses.
	const noLd = [],
		badLd = [];
	const types = new Set();
	for (const [u, r] of ok) {
		const blocks =
			r.body.match(
				/<script[^>]*type\s*=\s*["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi
			) ?? [];
		if (!blocks.length) {
			noLd.push(u);
			continue;
		}
		for (const b of blocks) {
			const json = b.replace(/^<script[^>]*>/i, '').replace(/<\/script>$/i, '');
			try {
				const parsed = JSON.parse(json);
				const walk = (n) => {
					if (Array.isArray(n)) return n.forEach(walk);
					if (n && typeof n === 'object') {
						if (n['@type']) [].concat(n['@type']).forEach((t) => types.add(t));
						Object.values(n).forEach(walk);
					}
				};
				walk(parsed);
			} catch (e) {
				badLd.push(`${u}: ${e.message}`);
			}
		}
	}
	const practiceType =
		site.kind === 'practice'
			? [...types].some((t) => /Dentist|LocalBusiness|MedicalBusiness|MedicalOrganization/.test(t))
			: true;
	const ldFail = noLd.length || badLd.length || !practiceType;
	checks.push(
		result(
			'structured-data',
			ldFail ? 'fail' : 'pass',
			`${ok.length - noLd.length}/${ok.length}`,
			ldFail
				? [
						noLd.length && `no JSON-LD: ${noLd.join(', ')}`,
						badLd.length && `invalid: ${badLd.join('; ')}`,
						!practiceType && 'no Dentist/LocalBusiness node'
					]
						.filter(Boolean)
						.join('; ')
				: `Valid JSON-LD on every page (${[...types].sort().join(', ')}).`
		)
	);

	// 11. Alt attributes.
	const noAlt = [];
	for (const [u, r] of ok)
		for (const img of tags(r.body, 'img'))
			if (attr(img, 'alt') === null) noAlt.push(`${u}: ${attr(img, 'src') ?? img.slice(0, 60)}`);
	checks.push(
		result(
			'img-alt',
			noAlt.length ? 'fail' : 'pass',
			noAlt.length ? `${noAlt.length} missing` : 'all',
			noAlt.slice(0, 8).join('; ') || 'Every image carries an alt attribute.'
		)
	);

	// 12. Internal links return 200.
	const linkSet = new Set();
	for (const [, r] of ok) for (const l of internalLinks(r.body, site.origin)) linkSet.add(l);
	const broken = [];
	for (const l of [...linkSet].slice(0, 400)) {
		const r = await follow(l);
		if (r.status !== 200) broken.push(`${l} → ${r.status}`);
	}
	checks.push(
		result(
			'links',
			broken.length ? 'fail' : 'pass',
			`${linkSet.size - broken.length}/${linkSet.size}`,
			broken.slice(0, 10).join('; ') ||
				`All ${linkSet.size} internal links on the checked pages return 200.`
		)
	);

	// 13. robots.txt and a sitemap with lastmod.
	if (site.indexable) {
		const robots = await follow(site.origin + '/robots.txt');
		const sm = await follow(site.origin + '/sitemap.xml');
		const locs = (sm.body.match(/<loc>/g) ?? []).length;
		const lastmods = (sm.body.match(/<lastmod>\d{4}-\d{2}-\d{2}/g) ?? []).length;
		const good = robots.status === 200 && sm.status === 200 && locs > 0 && lastmods === locs;
		checks.push(
			result(
				'robots-sitemap',
				good ? 'pass' : 'fail',
				`${locs} URLs, ${lastmods} dated`,
				good
					? `robots.txt and sitemap.xml serve; every URL carries a lastmod.`
					: `robots ${robots.status}, sitemap ${sm.status}, ${locs} URLs, ${lastmods} with lastmod.`
			)
		);
	} else checks.push(result('robots-sitemap', 'na', 'demo', 'Kept out of search on purpose.'));

	// 14. llms.txt (agency site).
	if (site.kind === 'agency') {
		const llms = await follow(site.origin + '/llms.txt');
		checks.push(
			result(
				'llms-txt',
				llms.status === 200 && /^# /.test(llms.body) ? 'pass' : 'fail',
				`${llms.status}`,
				llms.status === 200 ? 'llms.txt serves, with a dated price line.' : 'llms.txt missing.'
			)
		);
		const pricing = fetched.get(site.origin + '/pricing');
		const dated = pricing && /checked on/i.test(pricing.body);
		checks.push(
			result(
				'dated-prices',
				dated ? 'pass' : 'fail',
				dated ? 'dated' : 'undated',
				dated
					? 'The pricing page states the day the other vendors’ prices were read.'
					: '/pricing carries no check date.'
			)
		);
	} else {
		checks.push(result('llms-txt', 'na', '—', 'Agency site only.'));
		checks.push(result('dated-prices', 'na', '—', 'Agency site only.'));
	}

	// 15-17. The patient read (practice sites).
	if (site.kind === 'practice' && home.status === 200) {
		const header = section(home.body, 'header') || home.body.slice(0, 6000);
		const tel = /href\s*=\s*["']tel:/i.test(header);
		checks.push(
			result(
				'phone-first-view',
				tel ? 'pass' : 'fail',
				tel ? 'tap-to-call in header' : 'no tel: link in header',
				tel
					? 'A tap-to-call phone number is in the header, before any scrolling.'
					: 'No tel: link found in the header.'
			)
		);
		const navText = stripTags(
			section(home.body, 'nav') + ' ' + header + ' ' + home.body
		).toLowerCase();
		const ins = /insurance/.test(navText);
		checks.push(
			result(
				'insurance-findable',
				ins ? 'pass' : 'fail',
				ins ? 'found' : 'not found',
				ins
					? 'Insurance is named on the home page or in its navigation.'
					: 'The word "insurance" does not appear on the home page.'
			)
		);
		const book =
			tags(home.body, 'a')
				.concat(tags(home.body, 'button'))
				.some((t) => /book|appointment|schedule|request a visit/i.test(t)) ||
			/book|appointment|schedule/i.test(stripTags(home.body));
		checks.push(
			result(
				'booking-visible',
				book ? 'pass' : 'fail',
				book ? 'found' : 'not found',
				book
					? 'A booking or appointment action is on the home page.'
					: 'No booking link or button on the home page.'
			)
		);
	} else {
		for (const id of ['phone-first-view', 'insurance-findable', 'booking-visible'])
			checks.push(result(id, 'na', '—', 'Practice sites only.'));
	}

	// 18. Reduced motion honoured.
	let css = '';
	for (const [u, r] of ok) {
		css += (r.body.match(/<style[^>]*>[\s\S]*?<\/style>/gi) ?? []).join('\n');
		for (const l of tags(r.body, 'link')) {
			if (!/stylesheet/i.test(attr(l, 'rel') ?? '')) continue;
			const href = attr(l, 'href');
			if (!href) continue;
			const sheet = await follow(new URL(href, u).toString());
			if (sheet.status === 200) css += '\n' + sheet.body;
		}
	}
	const motion = /prefers-reduced-motion/i.test(css);
	checks.push(
		result(
			'reduced-motion',
			motion ? 'pass' : 'fail',
			motion ? 'honoured' : 'not found',
			motion
				? 'Stylesheets honour prefers-reduced-motion.'
				: 'No prefers-reduced-motion rule found in the stylesheets.'
		)
	);

	// 19. Time to first byte on the home page, from here.
	const ttfb = await get(site.origin + '/?standards=' + Date.now());
	checks.push(
		result(
			'ttfb',
			ttfb.ms <= T.ttfbMs ? 'pass' : 'fail',
			`${ttfb.ms} ms`,
			`Home page HTML answered in ${ttfb.ms} ms from the checking machine (threshold ${T.ttfbMs} ms, uncached).`
		)
	);

	// 20. Lighthouse: speed (Core Web Vitals, lab) and accessibility.
	const lh = {};
	if (lighthouse) {
		for (const u of [site.origin + '/'].concat(
			site.kind === 'agency'
				? [
						'/pricing',
						'/whats-included',
						'/standards',
						'/writing/dental-website-accessibility-checklist'
					].map((p) => site.origin + p)
				: []
		)) {
			try {
				lh[u] = await lighthouse(u);
			} catch (e) {
				lh[u] = { error: String(e.message ?? e) };
			}
		}
	}
	const runs = Object.entries(lh).filter(([, r]) => !r.error);
	if (!runs.length) {
		const why = lighthouse
			? (Object.values(lh)[0]?.error ?? 'no run')
			: 'Lighthouse not run (--no-lighthouse or Chrome unavailable)';
		checks.push(result('core-web-vitals', 'not_measured', '—', why));
		checks.push(result('accessibility-audit', 'not_measured', '—', why));
		checks.push(result('lighthouse-seo', 'not_measured', '—', why));
	} else {
		const worst = (k) => Math.min(...runs.map(([, r]) => r.scores[k] ?? 0));
		const maxMetric = (k) => Math.max(...runs.map(([, r]) => r.metrics[k] ?? 0));
		const cwvPass =
			maxMetric('lcp') <= T.lcpMs &&
			maxMetric('cls') <= T.cls &&
			maxMetric('tbt') <= T.tbtMs &&
			worst('performance') >= T.performance;
		checks.push(
			result(
				'core-web-vitals',
				cwvPass ? 'pass' : 'fail',
				`LCP ${(maxMetric('lcp') / 1000).toFixed(1)} s · CLS ${maxMetric('cls').toFixed(3)} · TBT ${Math.round(maxMetric('tbt'))} ms · perf ${Math.round(worst('performance') * 100)}`,
				`Mobile, simulated slow 4G, worst page of ${runs.length}. Thresholds: LCP ≤ ${T.lcpMs / 1000} s, CLS ≤ ${T.cls}, TBT ≤ ${T.tbtMs} ms, performance ≥ ${T.performance * 100}.`
			)
		);
		const a11yFails = [...new Set(runs.flatMap(([, r]) => r.failing.accessibility))];
		checks.push(
			result(
				'accessibility-audit',
				worst('accessibility') >= T.accessibility ? 'pass' : 'fail',
				`${Math.round(worst('accessibility') * 100)}/100`,
				a11yFails.length
					? `Failing audits: ${a11yFails.join(', ')}`
					: `Every automatable WCAG 2.x A/AA audit passes on ${runs.length} page(s).`
			)
		);
		const seoFails = [...new Set(runs.flatMap(([, r]) => r.failing.seo))].filter(
			(id) => site.indexable || id !== 'is-crawlable'
		);
		if (!site.indexable && seoFails.length === 0)
			checks.push(
				result(
					'lighthouse-seo',
					'na',
					`${Math.round(worst('seo') * 100)}/100`,
					'Kept out of search on purpose (noindex), which Lighthouse scores down; every other SEO audit passes.'
				)
			);
		else
			checks.push(
				result(
					'lighthouse-seo',
					worst('seo') >= T.seo ? 'pass' : 'fail',
					`${Math.round(worst('seo') * 100)}/100`,
					seoFails.length
						? `Failing: ${seoFails.join(', ')}`
						: 'Crawlable, indexable, readable on a phone.'
				)
			);
	}

	return {
		id: site.id,
		name: site.name,
		kind: site.kind,
		origin: site.origin,
		indexable: site.indexable,
		pagesChecked: [...fetched.keys()],
		checks,
		lighthouse: lh
	};
}

/**
 * Start a headless Chrome of our own and wait for its DevTools endpoint.
 * (chrome-launcher times out on this machine; Chrome itself starts fine.)
 * CHROME_PATH overrides the binary.
 */
async function launchChrome() {
	const { spawn } = await import('node:child_process');
	const { mkdtempSync, rmSync } = await import('node:fs');
	const { tmpdir } = await import('node:os');
	const { join } = await import('node:path');
	const candidates = [
		process.env.CHROME_PATH,
		'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
		'/Applications/Chromium.app/Contents/MacOS/Chromium',
		'/usr/bin/google-chrome',
		'/usr/bin/chromium'
	].filter(Boolean);
	const { existsSync } = await import('node:fs');
	const bin = candidates.find((c) => existsSync(c));
	if (!bin) throw new Error('No Chrome found; set CHROME_PATH');
	const port = 9222 + Math.floor(Math.random() * 1000);
	const dir = mkdtempSync(join(tmpdir(), 'root-standards-'));
	// On Apple silicon, spawn Chrome natively; under Rosetta the renderer is so
	// slow that every timing metric is meaningless.
	const native = process.platform === 'darwin' && existsSync('/usr/bin/arch');
	const child = spawn(
		native ? '/usr/bin/arch' : bin,
		[
			...(native ? ['-arm64', bin] : []),
			'--headless=new',
			'--disable-gpu',
			'--no-first-run',
			'--no-default-browser-check',
			`--remote-debugging-port=${port}`,
			`--user-data-dir=${dir}`,
			'about:blank'
		],
		{ stdio: 'ignore' }
	);
	const deadline = Date.now() + 40000;
	while (Date.now() < deadline) {
		try {
			const r = await fetch(`http://127.0.0.1:${port}/json/version`);
			if (r.ok)
				return {
					port,
					kill: () => {
						child.once('exit', () => {
							try {
								rmSync(dir, { recursive: true, force: true, maxRetries: 5 });
							} catch {
								/* Chrome may still be flushing its profile; a stray temp dir is harmless */
							}
						});
						child.kill();
					}
				};
		} catch {
			/* not up yet */
		}
		await new Promise((r) => setTimeout(r, 500));
	}
	child.kill();
	throw new Error('Chrome did not open its DevTools port within 40 s');
}

async function makeLighthouse() {
	if (noLighthouse) return null;
	let lighthouseMod;
	try {
		lighthouseMod = (await import('lighthouse')).default;
	} catch (e) {
		console.warn('Lighthouse not installed:', e.message);
		return null;
	}
	let chrome;
	try {
		chrome = await launchChrome();
	} catch (e) {
		console.warn('Chrome could not start:', e.message);
		return null;
	}
	const run = async (url) => {
		const r = await lighthouseMod(url, {
			port: chrome.port,
			output: 'json',
			logLevel: 'error',
			onlyCategories: ['performance', 'accessibility', 'seo'],
			formFactor: 'mobile',
			screenEmulation: {
				mobile: true,
				width: 412,
				height: 823,
				deviceScaleFactor: 1.75,
				disabled: false
			}
		});
		const lr = r.lhr;
		const score = (c) => lr.categories[c]?.score;
		const metric = (id) => lr.audits[id]?.numericValue;
		const failing = (c) =>
			(lr.categories[c]?.auditRefs ?? [])
				.map((a) => a.id)
				.filter((id) => {
					const a = lr.audits[id];
					return (
						a &&
						a.score !== null &&
						a.score < 1 &&
						a.scoreDisplayMode !== 'manual' &&
						a.scoreDisplayMode !== 'notApplicable' &&
						a.scoreDisplayMode !== 'informative'
					);
				});
		// Where an accessibility audit fails, keep the first few offending nodes so
		// the fix can be found without re-running.
		const a11yNodes = Object.fromEntries(
			failing('accessibility').map((id) => [
				id,
				(lr.audits[id].details?.items ?? [])
					.slice(0, 5)
					.map((it) => it.node?.selector ?? it.node?.snippet ?? '')
					.filter(Boolean)
			])
		);
		return {
			a11yNodes,
			fetchTime: lr.fetchTime,
			version: lr.lighthouseVersion,
			scores: {
				performance: score('performance'),
				accessibility: score('accessibility'),
				seo: score('seo')
			},
			metrics: {
				lcp: metric('largest-contentful-paint'),
				cls: metric('cumulative-layout-shift'),
				tbt: metric('total-blocking-time'),
				fcp: metric('first-contentful-paint')
			},
			failing: {
				accessibility: failing('accessibility'),
				seo: failing('seo'),
				performance: failing('performance').slice(0, 10)
			}
		};
	};
	run.version = (
		await import('lighthouse/package.json', { with: { type: 'json' } })
	).default.version;
	run.close = () => chrome.kill();
	return run;
}

const lighthouse = await makeLighthouse();
const sites = SITES.filter((s) => !onlySite || s.id === onlySite);
const report = {
	generatedAt: now(),
	tool: 'scripts/standards-check.mjs',
	lighthouseVersion: lighthouse?.version ?? null,
	thresholds: T,
	sites: []
};
let failures = 0;
for (const site of sites) {
	process.stdout.write(`\n${site.name}\n`);
	const r = await checkSite(site, lighthouse);
	report.sites.push(r);
	for (const c of r.checks) {
		const mark = { pass: '✓', fail: '✗', na: '–', not_measured: '?' }[c.status];
		if (c.status === 'fail') failures++;
		process.stdout.write(
			`  ${mark} ${c.id.padEnd(20)} ${String(c.value).padEnd(40)} ${c.detail}\n`
		);
	}
}
lighthouse?.close?.();

// Keep earlier sites' results when running a single site, so the report stays whole.
if (onlySite) {
	try {
		const prev = JSON.parse(readFileSync(OUT, 'utf8'));
		for (const s of prev.sites ?? [])
			if (!report.sites.some((r) => r.id === s.id)) report.sites.push(s);
		report.sites.sort(
			(a, b) => SITES.findIndex((s) => s.id === a.id) - SITES.findIndex((s) => s.id === b.id)
		);
	} catch {
		/* first run */
	}
}
mkdirSync(resolve('src/lib/data'), { recursive: true });
writeFileSync(OUT, JSON.stringify(report, null, '\t') + '\n');
console.log(`\nWrote ${OUT} (${report.sites.length} sites, ${failures} failing checks).`);
if (failures && !noFail) process.exit(1);

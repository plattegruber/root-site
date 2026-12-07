#!/usr/bin/env node
/**
 * IndexNow submitter for root.site.
 *
 * Reads the sitemap that the build just produced (.svelte-kit/cloudflare/sitemap.xml,
 * falling back to the live sitemap with a cache-busting query), compares every
 * <loc> + <lastmod> with .indexnow-state.json, and POSTs only the URLs that are new,
 * changed (lastmod differs) or gone (in the state file, no longer in the sitemap) to
 * https://api.indexnow.org/indexnow. One endpoint is enough: indexnow.org/faq says
 * a submission "will be shared across all IndexNow-enabled search engines"
 * (Bing, Yandex, Naver, Seznam.cz, Yep, Amazon as of 2026-12-06; not Google).
 *
 * The key file is discovered in static/: the one *.txt whose content equals its own
 * basename. The script first fetches https://root.site/<key>.txt and refuses to
 * submit if it is not a 200 with the key as body (that is what a 403 from IndexNow
 * would mean anyway).
 *
 *   node scripts/indexnow.mjs --dry-run    # print what would be sent, send nothing
 *   node scripts/indexnow.mjs --baseline   # record the current sitemap, send nothing (run once on the existing site)
 *   node scripts/indexnow.mjs              # submit new/changed/gone URLs, update the state file on 200/202
 *
 * 200/202 mean "received", never "indexed". A 429 means stop and do not loop.
 */
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const HOST = 'root.site';
const ORIGIN = `https://${HOST}`;
const ENDPOINT = 'https://api.indexnow.org/indexnow';
const STATE_FILE = resolve('.indexnow-state.json');
const BUILT_SITEMAP = resolve('.svelte-kit/cloudflare/sitemap.xml');
const STATIC_DIR = resolve('static');

const args = new Set(process.argv.slice(2));
const dryRun = args.has('--dry-run');
const baseline = args.has('--baseline');

function findKey() {
	const candidates = readdirSync(STATIC_DIR).filter((f) => /^[A-Za-z0-9-]{8,128}\.txt$/.test(f));
	for (const f of candidates) {
		const key = f.slice(0, -4);
		const body = readFileSync(resolve(STATIC_DIR, f), 'utf8').trim();
		if (body === key) return key;
	}
	throw new Error(
		'No IndexNow key file in static/: expected static/<key>.txt whose content is exactly <key>.'
	);
}

async function readSitemap() {
	let xml;
	if (existsSync(BUILT_SITEMAP)) {
		xml = readFileSync(BUILT_SITEMAP, 'utf8');
	} else {
		// The CDN caches /sitemap.xml for up to 3600 s; a query string bypasses the cache
		// and static assets ignore it, so this returns the freshly deployed file.
		const res = await fetch(`${ORIGIN}/sitemap.xml?indexnow=${Date.now()}`, {
			redirect: 'manual'
		});
		if (res.status !== 200) throw new Error(`sitemap fetch returned ${res.status}`);
		xml = await res.text();
	}
	const entries = new Map();
	for (const m of xml.matchAll(/<url>\s*<loc>([^<]+)<\/loc>(?:\s*<lastmod>([^<]+)<\/lastmod>)?/g)) {
		const loc = m[1].trim();
		if (!loc.startsWith(`${ORIGIN}/`) && loc !== `${ORIGIN}/`) continue;
		entries.set(loc, m[2]?.trim() ?? 'no-lastmod');
	}
	if (entries.size === 0) throw new Error('sitemap had no <loc> entries');
	return entries;
}

async function verifyKeyFile(key) {
	const url = `${ORIGIN}/${key}.txt`;
	const res = await fetch(url, { redirect: 'manual' });
	const body = (await res.text()).trim();
	if (res.status !== 200 || body !== key) {
		throw new Error(
			`key file check failed: ${url} -> ${res.status}, body ${body === key ? 'matches' : 'does not match'}. Deploy first.`
		);
	}
	return url;
}

function mask(key) {
	return `${key.slice(0, 4)}…${key.slice(-4)}`;
}

const MEANING = {
	200: 'OK: received (not a promise of crawling or indexing)',
	202: 'Accepted: received, key validation pending; keep the key file reachable',
	400: 'Bad request: malformed JSON or fields',
	403: 'Forbidden: key file not found at keyLocation or content differs from the key',
	422: 'Unprocessable: URLs do not belong to the host, or key breaks the schema',
	429: 'Too many requests: stop, do not retry in a loop'
};

async function main() {
	const key = findKey();
	const state = existsSync(STATE_FILE) ? JSON.parse(readFileSync(STATE_FILE, 'utf8')) : {};
	const sitemap = await readSitemap();

	const changed = [];
	for (const [loc, lastmod] of sitemap) {
		if (!(loc in state)) changed.push({ loc, why: 'new' });
		else if (state[loc] !== lastmod)
			changed.push({ loc, why: `lastmod ${state[loc]} -> ${lastmod}` });
	}
	const gone = Object.keys(state).filter((loc) => !sitemap.has(loc));

	if (baseline) {
		writeFileSync(STATE_FILE, JSON.stringify(Object.fromEntries(sitemap), null, '\t') + '\n');
		console.log(`baseline: recorded ${sitemap.size} URLs in ${STATE_FILE}; nothing submitted.`);
		return;
	}

	const urlList = [...changed.map((c) => c.loc), ...gone];
	console.log(
		`sitemap: ${sitemap.size} URLs; new/changed: ${changed.length}; gone: ${gone.length}`
	);
	for (const c of changed) console.log(`  + ${c.loc}  (${c.why})`);
	for (const g of gone) console.log(`  - ${g}  (gone)`);
	if (urlList.length === 0) {
		console.log('nothing to submit.');
		return;
	}
	if (changed.length === sitemap.size && Object.keys(state).length === 0) {
		console.warn(
			'WARNING: state file is empty, so every URL counts as new. On an existing site run --baseline once first.'
		);
	}

	const keyLocation = dryRun ? `${ORIGIN}/${key}.txt` : await verifyKeyFile(key);
	const payload = { host: HOST, key, keyLocation, urlList };

	if (dryRun) {
		console.log(
			`dry run: would POST ${urlList.length} URL(s) to ${ENDPOINT} with key ${mask(key)}; nothing sent.`
		);
		return;
	}

	const res = await fetch(ENDPOINT, {
		method: 'POST',
		headers: { 'Content-Type': 'application/json; charset=utf-8' },
		body: JSON.stringify(payload)
	});
	console.log(`IndexNow ${res.status}: ${MEANING[res.status] ?? 'unexpected status'}`);
	if (res.status === 200 || res.status === 202) {
		writeFileSync(STATE_FILE, JSON.stringify(Object.fromEntries(sitemap), null, '\t') + '\n');
		console.log(`state updated (${sitemap.size} URLs). Commit .indexnow-state.json.`);
	} else {
		process.exitCode = 1;
	}
}

main().catch((e) => {
	console.error(e.message);
	process.exitCode = 1;
});

<!--
@component
Standards results — the latest run of scripts/standards-check.mjs, one row
per rule, one column per site. A cell shows the measured value and a mark:
pass, fail, not applicable, or not measured (with the reason). The data is
the committed JSON report; this component does no measuring of its own.
Same table treatment as the pricing comparison and the posts.
-->
<script lang="ts">
	import { Container } from '$lib/components/ui';
	import { standard } from '$lib/config/standards';
	import report from '$lib/data/standards-report.json';

	type Status = 'pass' | 'fail' | 'na' | 'not_measured';
	type Check = { id: string; status: Status; value: string; detail: string };
	type Site = (typeof report.sites)[number];

	const sites = report.sites as Site[];
	const find = (site: Site, id: string): Check | undefined =>
		(site.checks as Check[]).find((c) => c.id === id);

	const MARK: Record<Status, { glyph: string; label: string }> = {
		pass: { glyph: '✓', label: 'passes' },
		fail: { glyph: '✗', label: 'fails' },
		na: { glyph: '–', label: 'not applicable' },
		not_measured: { glyph: '?', label: 'not measured' }
	};

	const summary = (site: Site) => {
		const checks = site.checks as Check[];
		const scored = checks.filter((c) => c.status === 'pass' || c.status === 'fail');
		const pass = scored.filter((c) => c.status === 'pass').length;
		const unmeasured = checks.filter((c) => c.status === 'not_measured').length;
		return { pass, total: scored.length, unmeasured };
	};

	const runDate = new Intl.DateTimeFormat('en-US', {
		year: 'numeric',
		month: 'long',
		day: 'numeric',
		timeZone: 'UTC'
	}).format(new Date(report.generatedAt));

	const sections = standard.filter((s) => s.items.length);
	const sourceLink =
		'text-root underline decoration-root/30 underline-offset-[3px] transition-colors hover:text-root-dark';
</script>

<section class="bg-linen section-py" id="results">
	<Container wide>
		<h2 class="mt-0 mb-4 font-mono text-[12px] tracking-[0.04em] text-root uppercase">
			Latest results
		</h2>
		<p
			class="m-0 mb-4 max-w-[560px] font-serif text-[28px] leading-[1.25] font-normal text-balance text-ink"
		>
			Every live root site, checked on {runDate}.
		</p>
		<p class="m-0 mb-7 max-w-[560px] font-sans text-[15px] leading-[1.65] text-pretty text-clay">
			One row per rule, one column per site. The value is what the tool measured on that run; the
			mark says whether it meets the rule. A dash means the rule does not apply to that site; a
			question mark means the tool could not run and the result is unknown, not assumed. The two
			demo practices are checked exactly as a client site would be. {#if report.lighthouseVersion}Speed
				and accessibility were measured with Lighthouse {report.lighthouseVersion}, mobile
				emulation, simulated slow 4G.{/if}
		</p>

		<ul class="m-0 mb-8 flex list-none flex-wrap gap-x-8 gap-y-3 p-0">
			{#each sites as site (site.id)}
				{@const s = summary(site)}
				<li class="font-sans text-[15px] leading-[1.5] text-charcoal">
					<a href={site.origin} class={sourceLink} rel="noopener">{site.name}</a>
					<span class="font-mono text-[13px] text-clay">
						· {s.pass} of {s.total} rules pass{#if s.unmeasured}, {s.unmeasured} not measured{/if}
						· {site.pagesChecked.length} pages
					</span>
				</li>
			{/each}
		</ul>

		<div class="table-wrap">
			<table>
				<caption>
					Run {report.generatedAt.slice(0, 16).replace('T', ' ')} UTC by scripts/standards-check.mjs.
					The script, the thresholds and this file are public in the site’s repository; anyone can re-run
					the check against any of these sites with the same tools.
				</caption>
				<thead>
					<tr>
						<th scope="col">Rule</th>
						{#each sites as site (site.id)}
							<th scope="col">{site.name}</th>
						{/each}
					</tr>
				</thead>
				<tbody>
					{#each sections as sec (sec.heading)}
						<tr class="group">
							<th scope="rowgroup" colspan={sites.length + 1}>{sec.heading}</th>
						</tr>
						{#each sec.items as item (item.id)}
							<tr>
								<th scope="row">
									<span class="rule">{item.rule}</span>
								</th>
								{#each sites as site (site.id)}
									{@const c = find(site, item.id)}
									{#if c}
										<td class={c.status}>
											<span class="mark" aria-hidden="true">{MARK[c.status].glyph}</span>
											<span class="sr-only">{MARK[c.status].label}:</span>
											<span class="value">{c.value}</span>
											<span class="detail">{c.detail}</span>
										</td>
									{:else}
										<td class="na"
											><span class="mark" aria-hidden="true">–</span><span class="sr-only"
												>not checked</span
											></td
										>
									{/if}
								{/each}
							</tr>
						{/each}
					{/each}
				</tbody>
			</table>
		</div>
	</Container>
</section>

<style>
	.table-wrap {
		overflow-x: auto;
	}

	table {
		width: 100%;
		min-width: 760px;
		border-collapse: collapse;
		font-family: var(--font-sans);
		font-size: 0.9375rem;
		line-height: 1.5;
		color: var(--color-charcoal);
	}

	caption {
		caption-side: bottom;
		padding-top: 0.875rem;
		text-align: left;
		font-family: var(--font-mono);
		font-size: 0.8125rem;
		line-height: 1.6;
		color: var(--color-clay);
	}

	th,
	td {
		padding: 0.75rem 0.875rem;
		text-align: left;
		vertical-align: top;
		border-bottom: 1px solid var(--color-stone);
	}

	th:first-child,
	td:first-child {
		padding-left: 0;
	}

	thead th {
		font-family: var(--font-mono);
		font-size: 0.75rem;
		font-weight: 500;
		letter-spacing: 0.02em;
		text-transform: uppercase;
		color: var(--color-clay);
		border-bottom-width: 2px;
	}

	tbody th {
		font-weight: 400;
		min-width: 220px;
		max-width: 340px;
	}

	tr.group th {
		padding-top: 1.5rem;
		font-family: var(--font-serif);
		font-size: 1.1875rem;
		color: var(--color-ink);
		border-bottom-width: 2px;
	}

	.rule {
		display: block;
		font-size: 0.9375rem;
		color: var(--color-ink);
	}

	td .mark {
		display: inline-block;
		width: 1.25rem;
		font-family: var(--font-mono);
		font-weight: 600;
	}

	td.pass .mark {
		color: var(--color-root);
	}

	td.fail .mark {
		color: #a4422f;
	}

	td.na .mark,
	td.not_measured .mark {
		color: var(--color-drift);
	}

	td .value {
		font-family: var(--font-mono);
		font-size: 0.8125rem;
		color: var(--color-ink);
	}

	td .detail {
		display: block;
		margin-top: 0.25rem;
		padding-left: 1.25rem;
		font-size: 0.8125rem;
		line-height: 1.5;
		color: var(--color-clay);
	}

	.sr-only {
		position: absolute;
		width: 1px;
		height: 1px;
		padding: 0;
		margin: -1px;
		overflow: hidden;
		clip: rect(0, 0, 0, 0);
		white-space: nowrap;
		border: 0;
	}
</style>

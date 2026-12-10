<!--
@component
Standards hero — the answer first: there is a written standard, every site is
checked against it, and the results are published here with the date. The
numbers come from the report and the thresholds, so the paragraph cannot
say something the table below does not.
-->
<script lang="ts">
	import { Container } from '$lib/components/ui';
	import { thresholds, standardItems } from '$lib/config/standards';
	import report from '$lib/data/standards-report.json';

	const runDate = new Intl.DateTimeFormat('en-US', {
		year: 'numeric',
		month: 'long',
		day: 'numeric',
		timeZone: 'UTC'
	}).format(new Date(report.generatedAt));

	const sites = report.sites.length;
	const rules = standardItems.length;
</script>

<section class="section-py" style="padding-bottom: var(--section-sm-v-padding)">
	<Container>
		<h1 class="m-0 mb-5 max-w-[600px] font-serif text-page-title font-normal text-balance text-ink">
			The root standard.
		</h1>
		<p class="m-0 mb-4 max-w-[560px] font-sans text-[17px] leading-[1.65] text-pretty text-clay">
			Every website we look after has to meet the same {rules} written rules: the largest thing on the
			page shows within {thresholds.lcpSeconds} seconds on a slow 4G phone, every automatable accessibility
			rule passes, HTTPS with a year-long lock, valid structured data on every page, no dead links, no
			WordPress, no accessibility widget. We run the checks before every launch, after every change and
			at least once a month, and we publish the results here with the date. The latest run was
			<time datetime={report.generatedAt}>{runDate}</time>, across {sites} live sites.
		</p>
		<p class="m-0 max-w-[520px] font-sans text-[15px] leading-[1.6] text-pretty text-clay">
			If a site fails a rule on a published run, it is fixed before the next run, and the next run
			shows it. Nothing on this page is written by hand except the rules themselves; the results are
			whatever the tools measured.
		</p>
	</Container>
</section>

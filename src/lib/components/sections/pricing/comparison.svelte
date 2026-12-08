<!--
@component
Published prices from other dental website vendors, next to root's, with
the check date visible. Every cell is a fact read on the vendor's own
pages on CHECKED_ON (facts ledger: findings/wave2-dental-website-companies-
compared.md, findings/wave2-dental-website-monthly-fee.md; Infinity Dental
Web and GetDentalWebsite re-read live the same day). A vendor that
publishes no price gets "not published" with the page we read linked, and a
vendor whose site refused our reader says so. root is last and labelled.

The table is a plain <table> styled like the tables in posts (mono
uppercase headers, stone hairlines, 15px body); the wrapper scrolls on
narrow phones so a wide row never forces the page to overflow.

Update CHECKED_ON and the cells together, never one without the other.
-->
<script lang="ts">
	import { Container } from '$lib/components/ui';
	import { pricing, price, foundingPrice } from '$lib/config/site';

	const CHECKED_ON = '2026-12-07';
	const CHECKED_ON_DISPLAY = 'December 7, 2026';

	type Source = { label: string; href: string };
	type Row = {
		vendor: string;
		setup: string;
		monthly: string;
		contract: string;
		keep: string;
		sources: Source[];
		own?: boolean;
	};

	const { founding } = pricing;

	const rows: Row[] = [
		{
			vendor: 'DocSites',
			setup: '$1,999 (Standard), $2,999 (PLUS) or $3,999 (Premier), one-time',
			monthly:
				'$89, month to month; covers hosting and up to one hour of updates. Extra custom pages $99 each.',
			contract: 'No long-term contract, no auto-renewal; cancel with 30 days’ notice',
			keep: '“You will always own the domain.” Content you provided is yours to keep; the site itself cannot be taken elsewhere because the templates are proprietary.',
			sources: [
				{ label: 'pricing', href: 'https://www.docsites.com/web-designs/' },
				{ label: 'FAQ', href: 'https://www.docsites.com/faq/' }
			]
		},
		{
			vendor: 'Infinity Dental Web',
			setup: 'Website $2,495 to $7,995, or $8,495 to $14,495, depending on the design',
			monthly: '$249 to $725 for SEO and maintenance, by website level',
			contract: 'Not stated on the page we read',
			keep: 'Not stated on the page we read',
			sources: [
				{
					label: 'features and pricing',
					href: 'https://www.infinitydentalweb.com/website-features.html'
				}
			]
		},
		{
			vendor: 'GetDentalWebsite',
			setup: '$797 build fee, invoiced after launch',
			monthly: 'From $137',
			contract: 'Month to month',
			keep: 'Domain in your name and your content is yours, with an export within 14 days; the site runs on Squarespace and “moving usually means rebuilding the design”',
			sources: [
				{ label: 'comparison page', href: 'https://getdentalwebsite.com/compare/squarespace' }
			]
		},
		{
			vendor: 'TNT Dental',
			setup:
				'$3,200 for a custom website; $5,200 with video and photos. The same page also says $3,700 and $2,900.',
			monthly: 'Not published; a full pricing guide is emailed after a form',
			contract: 'Not stated on the pages we read',
			keep: 'Content “is yours” and you can take it with you (TNT’s wording)',
			sources: [
				{ label: 'dental websites', href: 'https://www.tntdental.com/dental-websites.html' },
				{ label: 'pricing form', href: 'https://www.tntdental.com/download-pricing.html' }
			]
		},
		{
			vendor: 'Delmain',
			setup: 'Websites “start at $6,500” (the design price; its About page says “no setup fees”)',
			monthly: 'Marketing retainer; amount not published',
			contract: '6-month marketing retainer after launch, then month to month, cancel any time',
			keep: '“You also own everything we create.”',
			sources: [
				{ label: 'dental website design', href: 'https://delmain.co/dental-website-design/' },
				{ label: 'about', href: 'https://delmain.co/about/' }
			]
		},
		{
			vendor: 'Pro Impressions',
			setup: 'Not published',
			monthly: 'Not published; billed monthly, charged automatically',
			contract:
				'No fixed term stated; payments continue until your cancellation notice plus 30 days',
			keep: 'Design, text, images, data and domain(s) stay with the customer “in good standing”; files kept 90 days after termination',
			sources: [
				{ label: 'terms', href: 'https://www.proimpressionsmarketing.com/terms/' },
				{
					label: 'website design',
					href: 'https://www.proimpressionsmarketing.com/dental-website-design/'
				}
			]
		},
		{
			vendor: 'Smile Marketing',
			setup: 'Not published; pricing given on a discovery call',
			monthly: 'Not published',
			contract: '12-month initial agreement, then month to month with 30 days’ written notice',
			keep: '“You own the domain name,” your photos, your content and your logo. “You may not copy your Smile Marketing website to be hosted elsewhere”; design elements stay with the company.',
			sources: [
				{ label: 'pricing', href: 'https://www.smilemarketing.com/dental-website-pricing/' },
				{ label: 'terms', href: 'https://www.smilemarketing.com/service-plan-terms-of-service/' },
				{
					label: 'cancellation FAQ',
					href: 'https://www.smilemarketing.com/support-cancellation-faq/'
				}
			]
		},
		{
			vendor: 'Great Dental Websites',
			setup: 'Not published; sent by email after a form',
			monthly: 'Not published',
			contract: '“0 long-term contracts”; notice period not stated on the pages we read',
			keep: '“You control your site, your content, and your design” (its wording); whether a site can move off its platform is not stated',
			sources: [
				{ label: 'website platform', href: 'https://www.greatdentalwebsites.com/website-platform' },
				{ label: 'home', href: 'https://www.greatdentalwebsites.com/' }
			]
		},
		{
			vendor: 'Officite',
			setup: 'Not published; a “$0 Website Setup” promotion with no end date shown',
			monthly: 'Not published; consultation requested',
			contract:
				'Initial term set in the agreement; 12-month minimum “if stated”; auto-renews until an online cancellation form is filed, and fees for the rest of the term are still owed',
			keep: 'Terms: “no obligation to store, maintain or provide you a copy of any content” you provided; who the domain is registered to is not stated',
			sources: [
				{ label: 'packages and pricing', href: 'https://www.officite.com/packages-and-pricing/' },
				{ label: 'terms', href: 'https://www.officite.com/terms-and-conditions/' }
			]
		},
		{
			vendor: 'ProSites',
			setup: 'Could not read',
			monthly: 'Could not read',
			contract: 'Could not read',
			keep: 'Could not read. prosites.com blocks automated readers (robots.txt disallows all, HTTP 403), so we have no verified cell for it.',
			sources: [{ label: 'pricing page', href: 'https://www.prosites.com/pricing/' }]
		},
		{
			vendor: 'root.',
			own: true,
			setup: '$0',
			monthly: founding.active
				? `${price}; the first ${founding.limit} practices ${foundingPrice} while the founding offer is open`
				: price,
			contract: 'No contract, no notice period, no termination fee',
			keep: 'The domain is already registered in your name. We hand over the site files and help you move; the site stays live while you do.',
			sources: [{ label: 'what’s included', href: '/whats-included' }]
		}
	];

	const sourceLink =
		'text-root underline decoration-root/30 underline-offset-[3px] transition-colors hover:text-root-dark';
</script>

<section id="compared" style="padding-bottom: var(--section-v-padding)">
	<Container>
		<h2 class="mt-0 mb-4 font-mono text-[12px] tracking-[0.04em] text-root-light uppercase">
			Compared
		</h2>
		<h3
			class="m-0 mb-4 max-w-[560px] font-serif text-[28px] leading-[1.25] font-normal text-balance text-ink"
		>
			Published prices from dental website vendors, checked on {CHECKED_ON}
		</h3>
		<p class="m-0 mb-7 max-w-[520px] font-sans text-[15px] leading-[1.65] text-pretty text-clay">
			We make root. This table was built from each vendor’s own published pages; links in the row.
			Where a company publishes no price, the cell says so and links the page we read. Quotation
			marks are the vendor’s words.
		</p>

		<div class="table-wrap">
			<table>
				<caption>
					Prices and terms as published on each vendor’s own pages on {CHECKED_ON_DISPLAY}. Tell us
					if one has changed.
				</caption>
				<thead>
					<tr>
						<th scope="col">Vendor</th>
						<th scope="col">Setup</th>
						<th scope="col">Monthly</th>
						<th scope="col">Contract / notice</th>
						<th scope="col">What you keep if you cancel</th>
					</tr>
				</thead>
				<tbody>
					{#each rows as row (row.vendor)}
						<tr class={row.own ? 'own' : undefined}>
							<th scope="row">
								<span class="vendor">{row.vendor}</span>
								{#if row.own}<span class="note">we make it</span>{/if}
								<span class="sources">
									{#each row.sources as s, i (s.href)}
										{#if i > 0}<span aria-hidden="true">·</span>{/if}
										<a href={s.href} class={sourceLink} rel="noopener">{s.label}</a>
									{/each}
								</span>
							</th>
							<td>{row.setup}</td>
							<td>{row.monthly}</td>
							<td>{row.contract}</td>
							<td>{row.keep}</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>

		<p class="mt-6 mb-0 max-w-[520px] font-sans text-[14px] leading-[1.6] text-pretty text-drift">
			Fourteen companies, including the ones above, sit side by side in
			<a href="/writing/dental-website-companies-compared" class={sourceLink}
				>dental website companies compared</a
			>; what a monthly fee should cover is in
			<a href="/writing/dental-website-monthly-fee" class={sourceLink}
				>dental website monthly fees</a
			>.
		</p>
	</Container>
</section>

<style>
	/* Same table treatment as the posts (see editorial/prose.svelte). */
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
		min-width: 150px;
	}

	.vendor {
		display: block;
		font-family: var(--font-serif);
		font-size: 1.1875rem;
		line-height: 1.3;
		color: var(--color-ink);
	}

	.note {
		display: block;
		margin-top: 0.125rem;
		font-family: var(--font-mono);
		font-size: 0.75rem;
		letter-spacing: 0.02em;
		text-transform: uppercase;
		color: var(--color-root-light);
	}

	.sources {
		display: flex;
		flex-wrap: wrap;
		gap: 0.375rem;
		margin-top: 0.375rem;
		font-family: var(--font-mono);
		font-size: 0.75rem;
		line-height: 1.5;
		color: var(--color-drift);
	}

	tr.own td,
	tr.own th {
		background: var(--color-linen);
	}

	tr.own td:last-child {
		padding-right: 0.875rem;
	}
</style>

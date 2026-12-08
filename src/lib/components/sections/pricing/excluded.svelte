<!--
@component
What is not included — the honest edge of the offer, in the same row
pattern as the /whats-included spec sheet (serif term on the left, a short
explanation on the right, hairline dividers). Wording follows what the
site already says on /whats-included and in the buying FAQ; nothing here
is a new promise.
-->
<script lang="ts">
	import { Container } from '$lib/components/ui';

	const items = [
		{
			term: 'Photo and video shoots',
			text: 'We build around your real photos. If you don’t have photos yet, we’ll tell you exactly which eight to get and help you plan the shoot, but the photographer or videographer is yours to book and pay.'
		},
		{
			term: 'Paid ads',
			text: 'Local search fundamentals are included; running paid advertising campaigns and the ad spend behind them are not. We also won’t promise you a ranking.'
		},
		{
			term: 'Print',
			text: 'Business cards, brochures, signage and mailers are outside the service. The site is the product.'
		},
		{
			term: 'Replying to reviews',
			text: 'We keep your Google Business Profile accurate and complete. Replying to reviews stays with you, because replies land better in your own voice; we’ll show you how if you want.'
		},
		{
			term: 'Multi-location groups and DSOs',
			text: 'root is built for practices owned and run by the dentist. A second location under the same owner qualifies. Multi-location groups and DSOs need more than a few hours a month and a different kind of vendor.'
		}
	];
</script>

<section id="not-included" style="padding-bottom: var(--section-v-padding)">
	<Container>
		<h2 class="mt-0 mb-4 font-mono text-[12px] tracking-[0.04em] text-root-light uppercase">
			What is not included
		</h2>
		<div class="flex flex-col">
			{#each items as item (item.term)}
				<div class="flex flex-wrap gap-6 border-t border-stone py-8">
					<h3
						class="m-0 w-[210px] shrink-0 font-serif text-[22px] leading-[1.3] font-normal text-ink"
					>
						{item.term}
					</h3>
					<p
						class="m-0 max-w-[480px] min-w-[260px] flex-1 font-sans text-[15px] leading-[1.65] text-pretty text-clay"
					>
						{item.text}
					</p>
				</div>
			{/each}
		</div>
	</Container>
</section>

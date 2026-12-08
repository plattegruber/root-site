<!--
@component
Pricing hero — the answer first. One h1 and one short paragraph that states
the price, the absence of a setup fee, contract and notice period, what the
fee covers, and the founding offer while it is open. Every figure comes from
`pricing` in `$lib/config/site`, so the paragraph cannot drift from the card
below it or from the Offer nodes the route emits.
-->
<script lang="ts">
	import { Container } from '$lib/components/ui';
	import { pricing, price, foundingPrice } from '$lib/config/site';

	const { founding } = pricing;
</script>

<section class="section-py" style="padding-bottom: var(--section-sm-v-padding)">
	<Container>
		<h1 class="m-0 mb-5 max-w-[560px] font-serif text-page-title font-normal text-balance text-ink">
			What root costs.
		</h1>
		<p class="m-0 max-w-[520px] font-sans text-[17px] leading-[1.65] text-pretty text-clay">
			root costs {price} a month, flat. No setup fee, no contract, no notice period: you email us and
			stop paying. The fee covers a custom website, hosting, every update and Google Business Profile
			management for one independent dental practice.
			{#if founding.active}
				While the founding offer is open, the first {founding.limit} practices pay {foundingPrice} a month
				for as long as they stay.
			{:else}
				Everything on this page is included at that price. There is no other tier.
			{/if}
		</p>
	</Container>
</section>

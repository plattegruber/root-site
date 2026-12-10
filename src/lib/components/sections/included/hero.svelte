<!--
@component
What's-included hero — title plus two prefatory paragraphs.

The page is the spec sheet, but the framing keeps the posture: these are the
things taken care of for you, not a menu to choose from. The second paragraph
explains the grey jargon labels in the list below.
-->
<script lang="ts">
	import { Container } from '$lib/components/ui';
	import { pricing, price, foundingPrice } from '$lib/config/site';

	const { founding } = pricing;
</script>

<section class="section-py" style="padding-bottom: var(--section-sm-v-padding)">
	<Container>
		<h1 class="m-0 mb-5 max-w-[560px] font-serif text-page-title font-normal text-balance text-ink">
			Everything your practice’s website and Google presence need, without making it your job.
		</h1>
		<p class="m-0 mb-4 max-w-[520px] font-sans text-[17px] leading-[1.65] text-pretty text-clay">
			There is one service and one price: {price} a month, no setup fee, no contract. Every item on this
			page comes with it. Yes, it’s included. No, you don’t have to manage it.
		</p>
		{#if founding.active}
			<p class="m-0 mb-4 max-w-[520px] font-sans text-[15px] leading-[1.6] text-pretty text-clay">
				The first {founding.limit} practices get the same service for {foundingPrice} a month, locked
				in for as long as they stay.
				<a
					href="/#pricing"
					class="text-root underline decoration-root/30 underline-offset-[3px] transition-colors hover:text-root-dark"
					>Details on the homepage.</a
				>
			</p>
		{/if}
		<p class="m-0 max-w-[520px] font-sans text-[15px] leading-[1.6] text-pretty text-clay">
			Where the industry has a name for something, it’s in grey next to ours. Useful if you’re
			comparing root to the big companies. The rules every root site has to meet, and the latest
			checked results, are on
			<a
				href="/standards"
				class="text-root underline decoration-root/30 underline-offset-[3px] transition-colors hover:text-root-dark"
				>the standards page</a
			>.
		</p>
	</Container>
</section>

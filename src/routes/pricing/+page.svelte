<!--
@component
/pricing — the money page. Answer first (the price, in one paragraph), the
one-price card, what is not included, other vendors' published prices with
the check date, the money questions from the buying FAQ, then the ask.
The FAQ and CTA are the /whats-included components; the FAQ renders
`pricingFaq`, the same array the route's load() hands to faqSchema.
-->
<script lang="ts">
	import { Header, Footer } from '$lib/components/layout';
	import { Hero, Card, Excluded, Comparison } from '$lib/components/sections/pricing';
	import { FAQ, CTA } from '$lib/components/sections/included';
	import { pricingFaq } from '$lib/config/faq';
</script>

<Header currentPage="pricing" />

<main id="main">
	<Hero />
	<Card />
	<Excluded />
	<Comparison />
	<FAQ items={pricingFaq} heading="Money questions" />
	<CTA />
</main>

<Footer />

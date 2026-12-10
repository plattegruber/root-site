<!--
@component
/standards — the root standard: the rules every site we look after has to
meet, how each one is checked, and the latest dated result for every live
site. Answer first (what the standard is and when it was last checked), the
results table, then the rules in full, then how to read it and the cadence.
Everything in the results comes from src/lib/data/standards-report.json,
which only scripts/standards-check.mjs writes.
-->
<script lang="ts">
	import { Header, Footer } from '$lib/components/layout';
	import { Hero, Results, Rules, Method } from '$lib/components/sections/standards';
	import { CTA } from '$lib/components/sections/included';
</script>

<Header currentPage="standards" />

<main id="main">
	<Hero />
	<Results />
	<Rules />
	<Method />
	<CTA />
</main>

<Footer />

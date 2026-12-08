<script lang="ts">
	import { Header, Footer } from '$lib/components/layout';
	import { Hero, List, FAQ, CTA } from '$lib/components/sections/included';
</script>

<Header currentPage="included" />

<main id="main">
	<Hero />
	<List />
	<FAQ>
		<p class="m-0 max-w-[520px] font-sans text-[15px] leading-[1.6] text-pretty text-clay">
			The <a
				href="/pricing"
				class="text-root underline decoration-root/30 underline-offset-[3px] transition-colors hover:text-root-dark"
				>pricing page</a
			> has the same price next to what other dental website vendors publish, checked on a stated date.
		</p>
	</FAQ>
	<CTA />
</main>

<Footer />

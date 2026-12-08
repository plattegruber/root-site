<!--
@component
Buying questions — the commercial facts about root, in one place.

A short list of the things a dentist asks before deciding: price, what the
Google Business Profile work actually is, leaving, timing, moving a site,
and who qualifies. The answers live in `$lib/config/faq` so the same text
is emitted as FAQPage JSON-LD by the route's load().

`items` defaults to the full buying FAQ; /pricing passes its money subset.
Whatever array a page renders here is the array its load() must hand to
faqSchema, so the visible questions and the FAQPage node stay in parity.
Optional `children` render after the list (a closing line or a link).
-->
<script lang="ts">
	import type { Snippet } from 'svelte';
	import { Container } from '$lib/components/ui';
	import { buyingFaq } from '$lib/config/faq';
	import type { FaqItem } from '$lib/seo';

	type Props = {
		items?: FaqItem[];
		heading?: string;
		children?: Snippet;
	};

	let { items = buyingFaq, heading = 'Before you decide', children }: Props = $props();
</script>

<section id="questions" style="padding-bottom: var(--section-v-padding)">
	<Container>
		<h2 class="mt-0 mb-4 font-mono text-[12px] tracking-[0.04em] text-root-light uppercase">
			{heading}
		</h2>
		<div class="flex flex-col">
			{#each items as item (item.q)}
				<div class="flex flex-wrap gap-6 border-t border-stone py-8">
					<h3
						class="m-0 w-[210px] shrink-0 font-serif text-[22px] leading-[1.3] font-normal text-ink"
					>
						{item.q}
					</h3>
					<p
						class="m-0 max-w-[480px] min-w-[260px] flex-1 font-sans text-[15px] leading-[1.65] text-pretty text-clay"
					>
						{item.a}
					</p>
				</div>
			{/each}
		</div>
		{#if children}
			<div class="border-t border-stone pt-7">
				{@render children()}
			</div>
		{/if}
	</Container>
</section>

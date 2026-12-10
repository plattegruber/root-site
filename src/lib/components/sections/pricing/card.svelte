<!--
@component
The one-price card, on the pricing page. Same shape as the home pricing
section: the numeral, "no setup fee, no contract" in mono, and the eight
included items from `$lib/config/site`. When the founding offer is active a
second numeral follows under a hairline, with the standard price still
visible above it so the offer reads as an early-customer deal.
-->
<script lang="ts">
	import { Container, Divider } from '$lib/components/ui';
	import { pricing, included } from '$lib/config/site';
	import { cn } from '$lib/utils';

	const { monthly, founding } = pricing;

	const priceGrid =
		'pricing-grid grid grid-cols-[minmax(0,200px)_minmax(0,1fr)] items-start gap-10';
</script>

{#snippet priceBlock(amount: string, unit: string, note: string)}
	<div>
		<div class="flex items-baseline gap-1.5">
			<span class="font-serif text-(length:--price-numeral-size) leading-none text-ink"
				>{amount}</span
			>
			<span class="font-mono text-[15px] text-clay">{unit}</span>
		</div>
		<p class="mt-3.5 mb-0 font-mono text-[14px] leading-[1.6] text-clay">{note}</p>
	</div>
{/snippet}

<section id="price" style="padding-bottom: var(--section-v-padding)">
	<Container>
		<h2 class="mt-0 mb-6 font-mono text-[12px] tracking-[0.04em] text-root uppercase">
			One price. Everything included.
		</h2>

		<div class={priceGrid}>
			{@render priceBlock(`$${monthly}`, '/month', 'No setup fee. No contract.')}

			<ul class="m-0 list-none p-0">
				{#each included as item, i (item)}
					<li
						class={cn(
							'flex items-start gap-3.5 py-3 font-sans text-[15px] leading-[1.5] text-charcoal',
							i > 0 && 'border-t border-stone'
						)}
					>
						<span class="w-[18px] shrink-0 pt-0.5 font-mono text-[12px] text-root">
							{String(i + 1).padStart(2, '0')}
						</span>
						{item}
					</li>
				{/each}
			</ul>
		</div>

		<p class="mt-6 mb-0 max-w-[520px] font-sans text-[15px] leading-[1.6] text-pretty text-clay">
			The long version of each item is on
			<a
				href="/whats-included"
				class="text-root underline decoration-root/30 underline-offset-[3px] transition-colors hover:text-root-dark"
				>what’s included</a
			>. Nothing there is an upgrade. Every site is held to
			<a
				href="/standards"
				class="text-root underline decoration-root/30 underline-offset-[3px] transition-colors hover:text-root-dark"
				>a published standard</a
			>, checked before launch and every month, with the results posted.
		</p>

		{#if founding.active}
			<div class="my-10">
				<Divider />
			</div>

			<h2 class="mt-0 mb-6 font-mono text-[12px] tracking-[0.04em] text-root uppercase">
				Founding practices
			</h2>

			<div class={priceGrid}>
				{@render priceBlock(
					`$${founding.monthly}`,
					'/month',
					'Forever. Same service. No reduced tier.'
				)}

				<div class="flex flex-col gap-4">
					<p class="m-0 max-w-[520px] font-sans text-[15px] leading-[1.6] text-pretty text-clay">
						The first {founding.limit} independent practices get the complete service for ${founding.monthly}
						a month, locked in for as long as they remain customers. Everything above is included. The
						price is the only thing that’s different, and it doesn’t go up later.
					</p>
				</div>
			</div>
		{/if}
	</Container>
</section>

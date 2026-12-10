<!--
@component
The rules in full — every section of the standard, each item as the rule a
dentist can repeat, the industry's word for it in grey, how it is checked and
with what, and the human check that sits next to the automated one. The
"Yours" section has no automatable items and reads as prose.
-->
<script lang="ts">
	import { Container } from '$lib/components/ui';
	import { standard } from '$lib/config/standards';
</script>

<section class="section-py" id="rules">
	<Container>
		<h2 class="mt-0 mb-4 font-mono text-[12px] tracking-[0.04em] text-root uppercase">The rules</h2>
		<p
			class="m-0 mb-10 max-w-[560px] font-serif text-[28px] leading-[1.25] font-normal text-balance text-ink"
		>
			What a site has to do, how we know, and the industry’s name for it.
		</p>

		{#each standard as sec (sec.heading)}
			<div class="mb-12 last:mb-0">
				<h3 class="m-0 mb-3 font-serif text-[24px] leading-[1.25] font-normal text-ink">
					{sec.heading}
				</h3>
				<p
					class="m-0 mb-6 max-w-[560px] font-sans text-[15px] leading-[1.65] text-pretty text-clay"
				>
					{sec.intro}
				</p>
				{#if sec.items.length}
					<dl class="m-0 border-t border-stone">
						{#each sec.items as item (item.id)}
							<div
								class="grid gap-x-8 gap-y-2 border-b border-stone py-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]"
							>
								<dt class="m-0">
									<span class="block font-serif text-[19px] leading-[1.3] text-ink"
										>{item.rule}</span
									>
									{#if item.jargon}
										<span
											class="mt-1 block font-mono text-[12px] tracking-[0.02em] text-clay uppercase"
											>{item.jargon}</span
										>
									{/if}
									{#if item.appliesTo !== 'all'}
										<span class="mt-1 block font-mono text-[12px] text-root"
											>{item.appliesTo === 'practice' ? 'practice sites' : 'root.site'}</span
										>
									{/if}
								</dt>
								<dd class="m-0">
									<p class="m-0 font-sans text-[15px] leading-[1.65] text-pretty text-charcoal">
										<span class="font-mono text-[12px] tracking-[0.02em] text-clay uppercase"
											>Checked:</span
										>
										{item.how}
									</p>
									{#if item.manual}
										<p class="mt-2 mb-0 font-sans text-[15px] leading-[1.65] text-pretty text-clay">
											<span class="font-mono text-[12px] tracking-[0.02em] text-clay uppercase"
												>By hand:</span
											>
											{item.manual}
										</p>
									{/if}
								</dd>
							</div>
						{/each}
					</dl>
				{/if}
			</div>
		{/each}
	</Container>
</section>

<!--
@component
Footer — brand, the full map of the site in two short groups, copyright (in
the name of the LLC that runs root.).

The header stays short on purpose; this is where the long list lives, and
it is on every page, so each of these pages gets a sitewide link. Visible
top border separates it from the page above.
-->
<script lang="ts">
	import { footerNav, site } from '$lib/config/site';
</script>

<footer class="border-t border-stone py-10">
	<div
		class="mx-auto flex w-full max-w-(--container-page) flex-wrap justify-between gap-x-12 gap-y-8 px-6"
	>
		<a href="/" class="font-serif text-[20px] tracking-[-0.5px] text-ink no-underline"> root. </a>

		<nav class="flex flex-wrap gap-x-14 gap-y-8" aria-label="Footer">
			{#each footerNav as group (group.heading)}
				<div class="min-w-[160px]">
					<p class="m-0 mb-3 font-mono text-[12px] tracking-[0.04em] text-clay uppercase">
						{group.heading}
					</p>
					<ul class="m-0 flex list-none flex-col gap-2 p-0">
						{#each group.links as link (link.id)}
							<li>
								<a
									href={link.href}
									class="font-sans text-[13px] text-clay no-underline transition-colors duration-150 hover:text-charcoal"
								>
									{link.label}
								</a>
							</li>
						{/each}
					</ul>
				</div>
			{/each}
		</nav>

		<span class="basis-full font-sans text-[13px] text-clay">
			© {site.year} root.site · a service of {site.legal.entity}, {site.legal.state}
		</span>
	</div>
</footer>

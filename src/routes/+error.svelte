<!--
@component
Error page (404 and 5xx). Keeps the status SvelteKit sets; gives the visitor
a title that says what happened, the normal header and footer, and a way
back in. The root layout skips the canonical and og:url when `page.error`
is set, so a missing URL is never presented as a page to index.
-->
<script lang="ts">
	import { page } from '$app/state';
	import { Container } from '$lib/components/ui';
	import { Header, Footer } from '$lib/components/layout';
	import { site } from '$lib/config/site';

	const notFound = $derived(page.status === 404);
	const links = [
		{ href: '/', label: 'Home' },
		{ href: '/writing', label: 'Writing' },
		{ href: '/free-resources', label: 'Free resources' },
		{ href: '/whats-included', label: 'What’s included' }
	];
</script>

<svelte:head>
	<title>{notFound ? 'Page not found' : 'Something went wrong'} — root.</title>
	<meta name="robots" content="noindex, follow" />
</svelte:head>

<Header dark />

<main id="main" class="bg-ink section-py">
	<Container>
		<p class="m-0 mb-3 font-mono text-[13px] text-drift">{page.status}</p>
		<h1 class="m-0 mb-4 font-serif text-[36px] leading-[1.2] font-normal text-cream">
			{notFound ? 'That page isn’t here.' : 'Something went wrong on our side.'}
		</h1>
		<p class="m-0 max-w-[520px] font-sans text-[17px] leading-[1.6] text-drift">
			{#if notFound}
				It may have moved. The guides and the free tools are a click away.
			{:else}
				Try again in a moment, or email <a
					href="mailto:{site.email}"
					class="text-root-light underline underline-offset-2">{site.emailDisplay}</a
				>.
			{/if}
		</p>
		<ul class="m-0 mt-8 flex list-none flex-wrap gap-6 p-0 font-sans text-[15px]">
			{#each links as link (link.href)}
				<li>
					<a href={link.href} class="text-root-light underline underline-offset-2">{link.label}</a>
				</li>
			{/each}
		</ul>
	</Container>
</main>

<Footer />

<!--
@component
How to read this page — cadence, what the automated run can and cannot see,
what is checked by hand, and what to ask any other company. Written so a
dentist comparing vendors can take the questions to a sales call.
-->
<script lang="ts">
	import { Container } from '$lib/components/ui';
	import { cadence } from '$lib/config/standards';

	const link =
		'text-root underline decoration-root/30 underline-offset-[3px] transition-colors hover:text-root-dark';
</script>

<section class="bg-linen section-py" id="method">
	<Container>
		<h2 class="mt-0 mb-4 font-mono text-[12px] tracking-[0.04em] text-root uppercase">
			How to read this
		</h2>
		<p
			class="m-0 mb-8 max-w-[560px] font-serif text-[28px] leading-[1.25] font-normal text-balance text-ink"
		>
			What the checks can see, what they can’t, and what to ask anyone else.
		</p>

		<dl class="m-0 grid gap-x-8 gap-y-6 md:grid-cols-2">
			<div>
				<dt class="m-0 mb-1 font-serif text-[19px] leading-[1.3] text-ink">When it runs</dt>
				<dd class="m-0 font-sans text-[15px] leading-[1.65] text-pretty text-clay">
					{cadence.automated} The run that produced the table above is dated on the table. A site that
					fails a rule is fixed before the next run.
				</dd>
			</div>
			<div>
				<dt class="m-0 mb-1 font-serif text-[19px] leading-[1.3] text-ink">
					What a script cannot see
				</dt>
				<dd class="m-0 font-sans text-[15px] leading-[1.65] text-pretty text-clay">
					Whether the copy answers a nervous patient’s question. Whether the booking form reaches
					the front desk. Whether a screen reader user can finish a form, not just reach it.
					Automated accessibility tools catch roughly a third of what WCAG asks for. {cadence.manual}
				</dd>
			</div>
			<div>
				<dt class="m-0 mb-1 font-serif text-[19px] leading-[1.3] text-ink">The eight patients</dt>
				<dd class="m-0 font-sans text-[15px] leading-[1.65] text-pretty text-clay">
					The by-hand review reads the site as eight kinds of patient. Three of those checks are in
					the table; the rest, and the tools we released so anyone can run them, are on
					<a href="/free-resources" class={link}>free resources</a>.
				</dd>
			</div>
			<div>
				<dt class="m-0 mb-1 font-serif text-[19px] leading-[1.3] text-ink">
					Why the demos are in the table
				</dt>
				<dd class="m-0 font-sans text-[15px] leading-[1.65] text-pretty text-clay">
					Stillwater and Treehouse are fictional practices we built end to end to show the work.
					They are held to the same rules as a paying practice’s site, and when a client site
					launches it joins this table under its own name.
				</dd>
			</div>
			<div class="md:col-span-2">
				<dt class="m-0 mb-1 font-serif text-[19px] leading-[1.3] text-ink">
					Questions to ask any dental website company
				</dt>
				<dd class="m-0 font-sans text-[15px] leading-[1.65] text-pretty text-clay">
					Which accessibility standard and level do you build to, which tool checks it, and when did
					it last run on a site you built? What is the Largest Contentful Paint of your last three
					launches on a phone? Do you use an accessibility overlay? Is the site on WordPress, and
					who applies the plugin updates? Will you show me the result, dated? The answers to all of
					those for a root site are on this page. The longer list of buying questions is in
					<a href="/writing/questions-to-ask-a-dental-website-company" class={link}
						>questions to ask a dental website company</a
					>.
				</dd>
			</div>
		</dl>
	</Container>
</section>

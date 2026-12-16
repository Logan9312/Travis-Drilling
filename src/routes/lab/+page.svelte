<script lang="ts">
	import SectionHeading from '$lib/SectionHeading.svelte';
	import { variants } from './content';
</script>

<svelte:head>
	<title>Design experiments | Travis Drilling LTD.</title>
</svelte:head>

<section class="bg-white py-16 sm:py-24">
	<div class="page-container">
		<SectionHeading title="Design experiments" level={1}>
			Three redesigns of the whole site built around the new job-site photos, with the same words as
			the live site. Not linked from the live site.
		</SectionHeading>

		<ul class="mt-12 max-w-3xl border-t border-slate-200">
			{#each variants as variant (variant.href)}
				<li class="border-b border-slate-200 py-7">
					<a
						href={variant.href}
						class="font-display text-ink hover:text-brand-deep text-2xl font-bold underline underline-offset-4"
					>
						{variant.letter}: {variant.name}
					</a>
					<p class="mt-2 text-lg leading-relaxed text-slate-600">{variant.summary}</p>
				</li>
			{/each}
		</ul>
	</div>
</section>

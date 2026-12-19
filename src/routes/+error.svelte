<script lang="ts">
	import { page } from '$app/state';
	import DuskCall from '$lib/DuskCall.svelte';

	const notFound = $derived(page.status === 404);
</script>

<svelte:head>
	<title>{notFound ? 'Page not found' : 'Something went wrong'} | Travis Drilling LTD.</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<DuskCall header showEmail={false}>
	<h1>{notFound ? 'Page not found' : 'Something went wrong'}</h1>
	<p>
		{notFound
			? "There's no page at this address."
			: 'This page could not load. You can still reach us by phone.'}
	</p>
	{#snippet after()}
		<a class="back" href="/">Back to home</a>
	{/snippet}
</DuskCall>

<style>
	h1 {
		margin-bottom: 0.4em;
		font: 400 clamp(2.07rem, 3.26vw, 3.4312rem) / 1.15 var(--font-display);
		letter-spacing: -0.026em;
	}
	.back {
		display: flex;
		align-items: center;
		width: fit-content;
		min-height: 44px;
		margin-top: 0.9rem;
		font-weight: 700;
		text-decoration: underline;
		text-underline-offset: 0.22em;
	}
	.back:focus-visible {
		outline: 3px solid var(--color-brand);
		outline-offset: 3px;
	}
</style>

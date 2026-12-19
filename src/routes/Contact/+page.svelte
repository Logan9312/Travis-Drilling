<script lang="ts">
	import DuskCall from '$lib/DuskCall.svelte';
	import { location, phone } from '$lib/site';
</script>

<svelte:head>
	<title>Contact | Travis Drilling LTD.</title>
	<meta
		name="description"
		content="Contact Travis Drilling for water well drilling and service in Onoway, Alberta. Call {phone.display}."
	/>
</svelte:head>

<DuskCall header>
	<h1>Contact us</h1>
	<p>Call or email about a well, a pump, or anything else.</p>
	{#snippet after()}
		<p class="where">
			Based in {location}, serving the surrounding area.
			<a href="/#area">Towns we serve</a>
		</p>
	{/snippet}
</DuskCall>

<style>
	h1 {
		margin-bottom: 0.4em;
		font: 400 clamp(2.07rem, 3.26vw, 3.4312rem) / 1.15 var(--font-display);
		letter-spacing: -0.026em;
	}
	.where {
		margin-top: 0.4rem;
	}
	a {
		display: flex;
		align-items: center;
		justify-content: center;
		width: fit-content;
		min-height: 44px;
		margin-inline: auto;
		font-weight: 700;
		text-decoration: underline;
		text-underline-offset: 0.22em;
	}
	a:focus-visible {
		outline: 3px solid var(--color-brand);
		outline-offset: 3px;
	}
</style>

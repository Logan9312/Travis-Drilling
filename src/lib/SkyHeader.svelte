<script lang="ts">
	import { page } from '$app/state';
	import PhoneLink from '$lib/PhoneLink.svelte';
	import { navItems } from '$lib/site';

	// Logo, links and phone number. It has no bar of its own: it sits in the sky
	// of whatever photo opens the page.
	let { tone = 'light' }: { tone?: 'light' | 'dark' } = $props();
</script>

<header class={tone}>
	<a href="/" class="logo" aria-label="Travis Drilling, home">
		{#if tone === 'dark'}
			<img src="/img/logo_white_trim.png" alt="" width="532" height="288" />
		{:else}
			<img src="/img/logo_trim.png" alt="" width="532" height="288" />
		{/if}
	</a>
	<nav aria-label="Main">
		{#each navItems as item (item.href)}
			<a href={item.href} aria-current={page.url.pathname === item.href ? 'page' : undefined}
				>{item.label}</a
			>
		{/each}
	</nav>
	<PhoneLink {tone} />
</header>

<style>
	header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		position: relative;
		z-index: 2;
		width: min(86%, 83.25rem);
		margin-inline: auto;
		padding-top: 1.7438rem;
	}
	.logo {
		width: clamp(7.5375rem, 12vw, 11.25rem);
	}
	.logo img {
		width: 100%;
		height: auto;
	}
	nav {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: clamp(1.125rem, 3.1vw, 3.375rem);
	}
	nav a {
		display: flex;
		align-items: center;
		min-height: 44px;
		font: 500 clamp(0.9562rem, 1.35vw, 1.125rem) / 1.35 var(--font-label);
		text-transform: uppercase;
		letter-spacing: 0.035em;
		white-space: nowrap;
		text-decoration: none;
		text-underline-offset: 0.22em;
	}
	a:hover {
		text-decoration: underline;
	}
	nav a[aria-current='page'] {
		text-decoration: underline;
		text-decoration-color: var(--color-brand);
		text-decoration-thickness: 0.16em;
		text-underline-offset: 0.4em;
	}
	a:focus-visible {
		outline: 3px solid var(--color-brand);
		outline-offset: 3px;
	}

	@media (max-width: 54rem) {
		header {
			flex-wrap: wrap;
			width: 90%;
			padding-top: 1.1813rem;
		}
		.logo {
			width: clamp(6.525rem, 31vw, 9.5625rem);
		}
		nav {
			order: 2;
			gap: 3.8vw;
			width: 100%;
			margin-top: 0.6188rem;
		}
		nav a {
			font-size: clamp(0.8325rem, 3.78vw, 1.125rem);
		}
	}
</style>

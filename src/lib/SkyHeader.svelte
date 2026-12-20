<script lang="ts">
	import { page } from '$app/state';
	import logo from '$lib/img/logo_trim.webp';
	import logoWhite from '$lib/img/logo_white_trim.webp';
	import PhoneLink from '$lib/PhoneLink.svelte';
	import { canonicalPath, navItems } from '$lib/site';

	// Match the opening photo, including when the header stays pinned on mobile.
	let { tone = 'light' }: { tone?: 'light' | 'dark' } = $props();
</script>

<header class={tone}>
	<a href="/" class="logo" aria-label="Travis Drilling, home">
		{#if tone === 'dark'}
			<img src={logoWhite} alt="" width="532" height="288" />
		{:else}
			<img src={logo} alt="" width="532" height="288" />
		{/if}
	</a>
	<nav aria-label="Main">
		{#each navItems as item (item.href)}
			<a
				href={item.href}
				aria-current={canonicalPath(page.url.pathname) === item.href ? 'page' : undefined}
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
			position: fixed;
			inset: 0 0 auto;
			width: 100%;
			height: var(--mobile-header-height);
			padding: 0 5%;
			background: white;
			box-shadow: 0 1px 0 #0b11171f;
		}
		header.dark {
			background: var(--color-ink);
			box-shadow: 0 1px 0 #ffffff26;
		}
		.logo {
			width: auto;
		}
		.logo img {
			width: auto;
			height: 3rem;
		}
		nav {
			gap: 2vw;
		}
		nav a {
			font-size: clamp(0.8325rem, 2.1vw, 1rem);
		}
	}
	@media (width < 40rem) {
		header {
			flex-wrap: wrap;
			padding-top: 0.625rem;
		}
		nav {
			order: 2;
			justify-content: space-between;
			width: 100%;
			max-width: 26rem;
			margin-inline: auto;
		}
		nav a {
			font-size: clamp(0.8325rem, 3.78vw, 1.125rem);
		}
	}
</style>

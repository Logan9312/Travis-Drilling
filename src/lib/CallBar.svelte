<script lang="ts">
	import { onMount } from 'svelte';
	import logo from '$lib/img/logo_trim.webp';
	import PhoneLink from '$lib/PhoneLink.svelte';
	import { navItems } from '$lib/site';

	// On desktop, keep the links and phone handy once the header scrolls away.
	// Step aside while the large number is on screen.
	let scrollY = $state(0);
	let innerHeight = $state(0);
	let callBlockInView = $state(false);
	const shown = $derived(innerHeight > 0 && scrollY > innerHeight * 0.6 && !callBlockInView);

	onMount(() => {
		const number = document.querySelector('[data-call-block] .phone');
		if (!number) return;
		const observer = new IntersectionObserver(
			([entry]) => (callBlockInView = entry.isIntersecting)
		);
		observer.observe(number);
		return () => observer.disconnect();
	});
</script>

<svelte:window bind:scrollY bind:innerHeight />

<div class="bar" class:shown inert={!shown}>
	<a href="/" class="logo" aria-label="Travis Drilling, home">
		<img src={logo} alt="" width="532" height="288" />
	</a>
	<nav aria-label="Quick links">
		{#each navItems as item (item.href)}
			<a href={item.href}>{item.label}</a>
		{/each}
	</nav>
	<PhoneLink />
</div>

<style>
	.bar {
		position: fixed;
		inset: 0 0 auto;
		z-index: 50;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		padding: 0.55rem max(7%, calc((100% - 83.25rem) / 2));
		background: white;
		color: var(--color-ink);
		box-shadow:
			0 1px 0 #0b11171f,
			0 8px 20px -8px #0b111733;
		transform: translateY(-110%);
		transition: transform 0.2s ease-out;
	}
	.bar.shown {
		transform: none;
	}
	.logo img {
		width: auto;
		height: 3.4rem;
	}
	nav {
		display: flex;
		gap: clamp(1.125rem, 3.1vw, 3.375rem);
	}
	nav a {
		display: flex;
		align-items: center;
		min-height: 44px;
		font: 500 1rem/1.35 var(--font-label);
		letter-spacing: 0.035em;
		text-transform: uppercase;
		white-space: nowrap;
		text-underline-offset: 0.22em;
	}
	a:hover {
		text-decoration: underline;
	}
	a:focus-visible {
		outline: 3px solid var(--color-brand);
		outline-offset: 3px;
	}
	.bar :global(.phone) {
		font-size: 1.5rem;
	}
	@media (prefers-reduced-motion: reduce) {
		.bar {
			transition: none;
		}
	}
</style>

<script lang="ts">
	import { page } from '$app/state';
	import { variants } from './content';
	import './lab.css';

	let { children } = $props();

	const links = [{ href: '/', letter: 'Live', name: 'Current site' }, ...variants];
	const current = $derived(
		links.findLast((link) => link.href !== '/' && page.url.pathname.startsWith(link.href))?.href
	);
</script>

<svelte:head>
	<meta name="robots" content="noindex, nofollow" />
</svelte:head>

{@render children()}

<!-- Switcher between design experiments. Not part of any design. -->
{#if page.url.pathname !== '/lab'}
	<nav
		aria-label="Design experiments"
		data-lab-switcher
		class="bg-ink/95 fixed top-1/2 right-0 z-[60] flex -translate-y-1/2 flex-col gap-1 rounded-l-md p-1 text-sm font-bold shadow-lg ring-1 ring-white/15"
	>
		{#each links as link (link.href)}
			<a
				href={link.href}
				title={link.name}
				aria-current={current === link.href ? 'page' : undefined}
				class="flex min-h-9 min-w-9 items-center justify-center rounded px-1.5 {current ===
				link.href
					? 'bg-brand text-ink'
					: 'text-white hover:bg-white/15'}"
			>
				{link.letter}
			</a>
		{/each}
	</nav>
{/if}

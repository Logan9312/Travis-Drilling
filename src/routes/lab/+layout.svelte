<script lang="ts">
	import { page } from '$app/state';
	import { variants } from './content';

	let { children } = $props();

	const links = [{ href: '/', letter: 'Live', name: 'Current site' }, ...variants];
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
		class="bg-ink/95 fixed bottom-3 left-1/2 z-50 flex -translate-x-1/2 items-center gap-1 rounded-md p-1 text-sm font-bold shadow-lg ring-1 ring-white/15"
	>
		{#each links as link (link.href)}
			<a
				href={link.href}
				title={link.name}
				aria-current={page.url.pathname === link.href ? 'page' : undefined}
				class="flex min-h-9 min-w-9 items-center justify-center rounded px-2.5 {page.url
					.pathname === link.href
					? 'bg-brand text-ink'
					: 'text-white hover:bg-white/15'}"
			>
				{link.letter}
			</a>
		{/each}
	</nav>
{/if}

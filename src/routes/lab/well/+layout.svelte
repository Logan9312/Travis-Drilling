<script lang="ts">
	import { afterNavigate } from '$app/navigation';
	import { Menu, X } from 'lucide-svelte';
	import CallButton from '$lib/CallButton.svelte';
	import CopyEmailButton from '$lib/CopyEmailButton.svelte';
	import { email, location, phone } from '$lib/site';
	import { copy, navFor } from '../content';

	let { children } = $props();

	const base = '/lab/well';
	const nav = navFor(base);

	let menuOpen = $state(false);
	afterNavigate(() => (menuOpen = false));
</script>

<svelte:window onkeydown={(e) => e.key === 'Escape' && (menuOpen = false)} />

<div class="text-ink flex min-h-screen flex-col bg-white">
	<header class="sticky top-0 z-50 bg-white">
		<div class="flex items-center justify-between gap-4 px-5 py-2 md:px-12">
			<a href={base} class="shrink-0" aria-label="Travis Drilling, home">
				<img src="/img/logo.png" width="80" height="80" alt="" class="h-13 w-13 lg:h-15 lg:w-15" />
			</a>

			<nav aria-label="Main" class="hidden items-center gap-8 lg:flex">
				<ul class="flex items-center gap-8">
					{#each nav as item (item.href)}
						<li>
							<a
								href={item.href}
								class="hover:decoration-ink font-bold underline decoration-transparent decoration-[3px] underline-offset-8"
							>
								{item.label}
							</a>
						</li>
					{/each}
				</ul>
				<CallButton size="sm" surface="light" />
			</nav>

			<div class="flex items-center gap-1 lg:hidden">
				<CallButton size="sm" surface="light" />
				<button
					type="button"
					class="-mr-2 flex h-11 w-11 items-center justify-center rounded-md"
					onclick={() => (menuOpen = !menuOpen)}
					aria-expanded={menuOpen}
					aria-controls="well-menu"
					aria-label={menuOpen ? 'Close menu' : 'Open menu'}
				>
					{#if menuOpen}<X class="h-7 w-7" />{:else}<Menu class="h-7 w-7" />{/if}
				</button>
			</div>
		</div>

		{#if menuOpen}
			<nav
				id="well-menu"
				aria-label="Main"
				class="border-ink border-y-[3px] bg-white px-5 lg:hidden"
			>
				<ul>
					{#each nav as item (item.href)}
						<li class="border-b border-slate-300 last:border-0">
							<a
								href={item.href}
								onclick={() => (menuOpen = false)}
								class="font-display flex min-h-14 items-center text-xl font-extrabold"
							>
								{item.label}
							</a>
						</li>
					{/each}
				</ul>
			</nav>
		{/if}
	</header>

	<main class="grow">
		{@render children()}
	</main>

	<!-- Bedrock. Lines up with the column above it. -->
	<footer class="well bg-ink text-white">
		<div class="well-col py-12 lg:py-16">
			<div class="grid max-w-5xl gap-10 md:grid-cols-3">
				<div>
					<img src="/img/logo_white.png" alt="Travis Drilling" class="h-14 w-auto" />
					<p class="mt-5 max-w-xs text-lg leading-relaxed text-slate-300">{copy.footerLine}</p>
				</div>

				<div>
					<h2 class="font-display text-lg font-extrabold">Contact</h2>
					<ul class="mt-3 text-lg text-slate-200">
						<li>
							<a href={phone.href} class="inline-flex min-h-11 items-center hover:text-white">
								{phone.display}
							</a>
						</li>
						<li><CopyEmailButton {email} tone="dark" textClass="font-normal text-lg" /></li>
						<li class="flex min-h-11 items-center">{location}, Canada</li>
					</ul>
				</div>

				<nav aria-label="Footer">
					<h2 class="font-display text-lg font-extrabold">Pages</h2>
					<ul class="mt-3 text-lg text-slate-200">
						{#each nav as item (item.href)}
							<li>
								<a href={item.href} class="inline-flex min-h-11 items-center hover:text-white">
									{item.label}
								</a>
							</li>
						{/each}
					</ul>
				</nav>
			</div>

			<p class="mt-10 text-slate-400">&copy; {new Date().getFullYear()} Travis Drilling LTD.</p>
		</div>
	</footer>
</div>

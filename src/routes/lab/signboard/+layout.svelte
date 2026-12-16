<script lang="ts">
	import { afterNavigate } from '$app/navigation';
	import { Menu, X } from 'lucide-svelte';
	import CallButton from '$lib/CallButton.svelte';
	import CopyEmailButton from '$lib/CopyEmailButton.svelte';
	import { email, location, phone } from '$lib/site';
	import { copy, navFor } from '../content';

	let { children } = $props();

	const base = '/lab/signboard';
	const nav = navFor(base);

	let menuOpen = $state(false);
	afterNavigate(() => (menuOpen = false));
</script>

<svelte:window onkeydown={(e) => e.key === 'Escape' && (menuOpen = false)} />

<div class="text-ink flex min-h-screen flex-col bg-white">
	<header class="sticky top-0 z-50 bg-white">
		<div class="sb-page flex items-center justify-between gap-4 py-2.5">
			<a href={base} class="shrink-0" aria-label="Travis Drilling, home">
				<img src="/img/logo.png" width="80" height="80" alt="" class="h-14 w-14 lg:h-16 lg:w-16" />
			</a>

			<nav aria-label="Main" class="hidden items-center gap-9 lg:flex">
				<ul class="flex items-center gap-8">
					{#each nav as item (item.href)}
						<li>
							<a
								href={item.href}
								class="sb-wide hover:decoration-brand text-[0.95rem] underline decoration-transparent decoration-4 underline-offset-8"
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
					aria-controls="sb-menu"
					aria-label={menuOpen ? 'Close menu' : 'Open menu'}
				>
					{#if menuOpen}<X class="h-7 w-7" />{:else}<Menu class="h-7 w-7" />{/if}
				</button>
			</div>
		</div>

		{#if menuOpen}
			<nav id="sb-menu" aria-label="Main" class="border-ink border-t-2 bg-white lg:hidden">
				<ul class="sb-page pb-4">
					{#each nav as item (item.href)}
						<li class="border-ink border-b-2">
							<a
								href={item.href}
								onclick={() => (menuOpen = false)}
								class="sb-wide flex min-h-16 items-center text-2xl"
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

	<footer class="bg-ink text-white">
		<div class="sb-page py-12 lg:py-16">
			<div class="grid gap-10 md:grid-cols-[minmax(0,5fr)_minmax(0,4fr)_minmax(0,3fr)]">
				<div>
					<img src="/img/logo_white.png" alt="Travis Drilling" class="h-16 w-auto" />
					<p class="mt-5 max-w-xs text-lg leading-relaxed text-slate-300">{copy.footerLine}</p>
				</div>

				<div>
					<h2 class="sb-wide text-lg">Contact</h2>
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
					<h2 class="sb-wide text-lg">Pages</h2>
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

			<p class="mt-12 text-slate-400">&copy; {new Date().getFullYear()} Travis Drilling LTD.</p>
		</div>
		<div class="bg-brand h-4" aria-hidden="true"></div>
	</footer>
</div>

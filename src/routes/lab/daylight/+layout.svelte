<script lang="ts">
	import { afterNavigate } from '$app/navigation';
	import { Menu, Phone, X } from 'lucide-svelte';
	import CallButton from '$lib/CallButton.svelte';
	import CopyEmailButton from '$lib/CopyEmailButton.svelte';
	import { email, location, phone } from '$lib/site';
	import { copy, navFor } from '../content';

	let { children } = $props();

	const base = '/lab/daylight';
	const nav = navFor(base);

	let menuOpen = $state(false);
	afterNavigate(() => (menuOpen = false));
</script>

<svelte:window onkeydown={(e) => e.key === 'Escape' && (menuOpen = false)} />

<!-- Bottom padding on phones leaves room for the pinned call bar. -->
<div class="bg-ink flex min-h-screen flex-col pb-16 text-white lg:pb-0">
	<header class="bg-ink fixed inset-x-0 top-0 z-50 h-14 border-b border-white/10 lg:h-16">
		<div class="flex h-full items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
			<a href={base} class="shrink-0" aria-label="Travis Drilling, home">
				<img
					src="/img/logo_white.png"
					width="80"
					height="80"
					alt=""
					class="h-11 w-11 lg:h-12 lg:w-12"
				/>
			</a>

			<nav aria-label="Main" class="hidden items-center gap-8 lg:flex">
				<ul class="flex items-center gap-8">
					{#each nav as item (item.href)}
						<li>
							<a
								href={item.href}
								class="hover:decoration-brand font-bold text-slate-100 underline decoration-transparent decoration-2 underline-offset-8 hover:text-white"
							>
								{item.label}
							</a>
						</li>
					{/each}
				</ul>
				<CallButton size="sm" />
			</nav>

			<button
				type="button"
				class="-mr-2 flex h-11 w-11 items-center justify-center rounded-md lg:hidden"
				onclick={() => (menuOpen = !menuOpen)}
				aria-expanded={menuOpen}
				aria-controls="dl-menu"
				aria-label={menuOpen ? 'Close menu' : 'Open menu'}
			>
				{#if menuOpen}<X class="h-7 w-7" />{:else}<Menu class="h-7 w-7" />{/if}
			</button>
		</div>

		{#if menuOpen}
			<nav
				id="dl-menu"
				aria-label="Main"
				class="bg-ink fixed inset-x-0 top-14 bottom-16 overflow-y-auto border-t border-white/10 px-5 py-4 sm:px-8 lg:hidden"
			>
				<ul>
					{#each nav as item (item.href)}
						<li class="border-b border-white/10">
							<a
								href={item.href}
								onclick={() => (menuOpen = false)}
								class="dl-display flex min-h-18 items-center text-3xl"
							>
								{item.label}
							</a>
						</li>
					{/each}
				</ul>
			</nav>
		{/if}
	</header>

	<main class="grow pt-14 lg:pt-16">
		{@render children()}
	</main>

	<footer class="border-t border-white/10">
		<div class="grid gap-10 px-5 py-12 sm:px-8 md:grid-cols-3 lg:px-10 lg:py-16">
			<div>
				<img src="/img/logo_white.png" alt="Travis Drilling" class="h-14 w-auto" />
				<p class="mt-5 max-w-xs text-lg leading-relaxed text-slate-300">{copy.footerLine}</p>
			</div>

			<div>
				<h2 class="dl-display text-xl">Contact</h2>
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
				<h2 class="dl-display text-xl">Pages</h2>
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
		<p class="border-t border-white/10 px-5 py-6 text-slate-400 sm:px-8 lg:px-10">
			&copy; {new Date().getFullYear()} Travis Drilling LTD.
		</p>
	</footer>

	<!-- Phones: the call is always under the thumb. -->
	<a
		href={phone.href}
		class="bg-brand text-ink fixed inset-x-0 bottom-0 z-50 flex h-16 items-center justify-center gap-3 text-xl font-bold lg:hidden"
	>
		<Phone class="h-5 w-5" aria-hidden="true" />
		<span><span class="sr-only">Call </span>{phone.display}</span>
	</a>
</div>

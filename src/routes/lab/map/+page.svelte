<script lang="ts">
	// Design A, "Map": the page is built round a real map of where the rig
	// works. Towns sit at their true positions, lakes are the logo blue, and
	// the services read as the map's key.
	import CallButton from '$lib/CallButton.svelte';
	import CopyEmailButton from '$lib/CopyEmailButton.svelte';
	import { mapLakes, mapRoads, mapSize, mapTowns } from '$lib/areaMap';
	import {
		about,
		areaLead,
		areaOutside,
		estimateLead,
		lead,
		motto,
		serviceArea,
		services,
		servicesLead
	} from '$lib/content';
	import { email, phone } from '$lib/site';
</script>

<svelte:head>
	<title>Design A: Map | Travis Drilling LTD.</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<div class="bg-white">
	<div
		class="lg:page-container lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)] lg:gap-12 lg:py-14"
	>
		<div class="px-5 pt-7 pb-6 sm:px-8 lg:self-center lg:p-0">
			<h1 class="font-display text-ink text-[2.75rem] leading-[0.95] font-extrabold sm:text-6xl">
				Travis Drilling <span class="text-brand-deep">LTD.</span>
			</h1>
			<p class="mt-4 text-xl leading-snug text-slate-800">{lead}</p>
			<div class="mt-6 hidden lg:block"><CallButton surface="light" /></div>
			<div id="area" class="mt-9 hidden scroll-mt-24 lg:block">
				<h2 class="font-display text-ink text-2xl font-extrabold">Service area</h2>
				<p class="mt-2 text-lg text-slate-800">{areaLead}</p>
				<p class="mt-2 text-lg text-slate-800">{areaOutside}</p>
			</div>
		</div>

		<div>
			<div
				class="map border-ink relative overflow-hidden border-y-[3px] bg-[#eef1ee] lg:border-[3px]"
				style="aspect-ratio: {mapSize.width} / {mapSize.height}"
			>
				<svg
					viewBox="0 0 {mapSize.width} {mapSize.height}"
					class="absolute inset-0 h-full w-full"
					aria-hidden="true"
				>
					<path d={mapLakes} fill="#00bfff" />
					<path
						d={mapRoads}
						fill="none"
						stroke="#8b96a3"
						stroke-width="1.75"
						stroke-linejoin="round"
						vector-effect="non-scaling-stroke"
					/>
				</svg>
				<ul>
					{#each serviceArea as town (town)}
						{@const t = mapTowns[town]}
						<li
							class="town"
							data-place={t.place}
							data-home={town === 'Onoway' ? '' : undefined}
							style="left: {t.x}%; top: {t.y}%"
						>
							<span>{town}</span>
						</li>
					{/each}
				</ul>
				<p class="absolute right-1.5 bottom-1 text-[0.625rem] text-slate-600">
					© OpenStreetMap contributors
				</p>
			</div>
			<div class="px-5 pt-5 sm:px-8 lg:hidden">
				<h2 class="font-display text-ink text-2xl font-extrabold">Service area</h2>
				<p class="mt-1 text-lg text-slate-800">{areaLead}</p>
				<p class="mt-2 text-lg text-slate-800">{areaOutside}</p>
				<CallButton surface="light" class="mt-6 w-full sm:w-auto" />
			</div>
		</div>
	</div>

	<!-- The key -->
	<section id="services" class="page-container scroll-mt-24 py-12 lg:pt-4 lg:pb-16">
		<div class="border-ink border-[3px]">
			<div class="border-ink border-b-[3px] px-4 py-4 sm:px-6">
				<h2 class="font-display text-ink text-2xl font-extrabold">What we do</h2>
				<p class="mt-1 text-lg text-slate-800">{servicesLead}</p>
			</div>
			<ul class="grid sm:grid-cols-2 lg:grid-cols-3">
				{#each services as service (service.title)}
					<li class="key flex gap-3.5 px-4 py-4 sm:px-6">
						<span class="bg-brand border-ink mt-1 h-4 w-4 shrink-0 border-2" aria-hidden="true"
						></span>
						<div>
							<h3 class="font-display text-ink text-xl leading-tight font-extrabold">
								{service.title}
							</h3>
							<p class="mt-1 text-slate-800">{service.description}</p>
						</div>
					</li>
				{/each}
			</ul>
		</div>
	</section>

	<section id="about" class="bg-ink scroll-mt-24 text-white">
		<div
			class="page-container grid gap-10 py-12 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-16 lg:py-16"
		>
			<div>
				<h2 class="font-display text-2xl font-extrabold">About Travis Drilling</h2>
				<p class="mt-3 max-w-2xl text-xl leading-relaxed text-slate-200">{about}</p>
				<p class="font-poster text-brand mt-8 text-4xl leading-none tracking-wide uppercase">
					{#each motto as line, i (line)}
						{#if i > 0}<span class="text-white" aria-hidden="true"> / </span>{/if}<span
							class="whitespace-nowrap">{line}</span
						>
					{/each}
				</p>
			</div>
			<div id="contact" class="scroll-mt-24 lg:text-right">
				<h2 class="font-display text-2xl font-extrabold">Get an estimate</h2>
				<p class="mt-3 text-xl text-slate-200 lg:ml-auto lg:max-w-sm">{estimateLead}</p>
				<a
					href={phone.href}
					class="font-poster text-brand mt-5 block text-[19vw] leading-none sm:text-8xl"
				>
					<span class="sr-only">Call </span>{phone.display}
				</a>
				<p class="mt-6 text-slate-300">Or email</p>
				<CopyEmailButton {email} tone="dark" />
			</div>
		</div>
	</section>
</div>

<style>
	.town {
		position: absolute;
		width: 0;
		height: 0;
	}

	.town::before {
		content: '';
		position: absolute;
		top: -0.25rem;
		left: -0.25rem;
		width: 0.5rem;
		height: 0.5rem;
		border-radius: 50%;
		background: var(--color-ink);
	}

	.town span {
		position: absolute;
		font-family: var(--font-display);
		font-size: 0.75rem;
		font-weight: 700;
		line-height: 1;
		white-space: nowrap;
		color: var(--color-ink);
		/* A halo so names stay readable where they cross a highway or a lake. */
		text-shadow:
			1.5px 0 #eef1ee,
			-1.5px 0 #eef1ee,
			0 1.5px #eef1ee,
			0 -1.5px #eef1ee,
			1px 1px #eef1ee,
			-1px -1px #eef1ee,
			1px -1px #eef1ee,
			-1px 1px #eef1ee;
	}

	.town[data-place='e'] span {
		top: 0;
		left: 0.5rem;
		transform: translateY(-50%);
	}
	.town[data-place='w'] span {
		top: 0;
		right: 0.5rem;
		transform: translateY(-50%);
	}
	.town[data-place='s'] span {
		top: 0.45rem;
		left: 0;
		transform: translateX(-50%);
	}
	.town[data-place='ne'] span {
		bottom: 0.4rem;
		left: 0.1rem;
	}
	.town[data-place='nw'] span {
		right: 0.1rem;
		bottom: 0.4rem;
	}
	.town[data-place='se'] span {
		top: 0.4rem;
		left: 0.1rem;
	}
	.town[data-place='sw'] span {
		top: 0.4rem;
		right: 0.1rem;
	}

	/* Home base: the logo's blue block, and a bigger name. */
	.town[data-home]::before {
		top: -0.4375rem;
		left: -0.4375rem;
		width: 0.875rem;
		height: 0.875rem;
		border: 2.5px solid var(--color-ink);
		border-radius: 0;
		background: var(--color-brand);
	}
	.town[data-home] span {
		left: 0.7rem;
		font-size: 0.9375rem;
		font-weight: 900;
	}

	@media (min-width: 40rem) {
		.town span {
			font-size: 0.9375rem;
		}
		.town[data-home] span {
			font-size: 1.25rem;
		}
	}

	.key {
		border-top: 1px solid var(--color-slate-300);
	}
	.key:first-child {
		border-top: 0;
	}
	@media (min-width: 40rem) {
		.key:nth-child(2) {
			border-top: 0;
		}
		.key:nth-child(even) {
			border-left: 1px solid var(--color-slate-300);
		}
	}
	@media (min-width: 64rem) {
		.key:nth-child(3) {
			border-top: 0;
		}
		.key:nth-child(even) {
			border-left: 0;
		}
		.key:not(:nth-child(3n + 1)) {
			border-left: 1px solid var(--color-slate-300);
		}
	}
</style>

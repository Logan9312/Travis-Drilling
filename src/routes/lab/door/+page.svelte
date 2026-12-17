<script lang="ts">
	// Design B, "Truck door": the red of the trucks, lettered the way a truck
	// door is lettered: the name largest, then the town, then the number.
	import CopyEmailButton from '$lib/CopyEmailButton.svelte';
	import Fit from '$lib/Fit.svelte';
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
	import { email, location, phone } from '$lib/site';
</script>

<svelte:head>
	<title>Design B: Truck door | Travis Drilling LTD.</title>
	<meta name="robots" content="noindex" />
</svelte:head>

{#snippet heading(text: string)}
	<h2 class="font-display text-ink text-3xl font-extrabold sm:text-4xl">{text}</h2>
	<div class="bg-truck mt-4 h-1.5 w-14"></div>
{/snippet}

<div class="door">
	<!-- The door -->
	<section class="bg-truck text-white">
		<div class="page-container grid items-center gap-8 py-10 sm:py-14 lg:grid-cols-2 lg:gap-16">
			<div class="mx-auto w-full max-w-md lg:max-w-lg">
				<h1 class="font-poster">
					<Fit tag="span" text="Travis" ratio={1.93} class="block" />
					<Fit tag="span" text="Drilling LTD." ratio={3.73} class="block" />
				</h1>
				<p
					class="font-display mt-4 border-y-2 border-white py-2 text-center text-lg font-bold tracking-[0.3em] uppercase sm:text-xl"
				>
					{location}
				</p>
				<a href={phone.href} class="mt-4 block hover:text-black">
					<span class="sr-only">Call </span>
					<Fit text={phone.display} ratio={4.18} class="font-poster" />
				</a>
			</div>
			<p class="text-xl leading-snug sm:text-2xl lg:max-w-md lg:text-3xl lg:leading-snug">{lead}</p>
		</div>
	</section>

	<img
		src="/img/band_drill_tall.webp"
		srcset="/img/band_drill_tall.webp 800w, /img/band_drill_wide.webp 1600w"
		sizes="100vw"
		alt="The Travis Drilling rig, the company name lettered on its side, at work beside a stand of poplars in winter"
		width="800"
		height="1000"
		class="aspect-[4/5] w-full object-cover object-[50%_80%] sm:aspect-[16/9] lg:aspect-[21/9]"
		fetchpriority="high"
	/>

	<section id="services" class="scroll-mt-24 bg-white py-16 sm:py-24">
		<div class="page-container grid gap-10 lg:grid-cols-[20rem_minmax(0,1fr)] lg:gap-16">
			<div>
				{@render heading('What we do')}
				<p class="mt-5 text-lg leading-relaxed text-slate-700">{servicesLead}</p>
			</div>
			<ul class="border-ink grid gap-x-10 border-t-2 sm:grid-cols-2">
				{#each services as service (service.title)}
					<li class="border-b border-slate-300 py-6">
						<h3 class="font-display text-ink text-[1.375rem] font-extrabold sm:text-2xl">
							{service.title}
						</h3>
						<p class="mt-1.5 text-lg leading-relaxed text-slate-700">{service.description}</p>
					</li>
				{/each}
			</ul>
		</div>
	</section>

	<!-- The tailgate: the motto, white on red -->
	<section class="bg-truck text-white">
		<div class="page-container py-12 sm:py-16">
			<p
				class="font-poster text-[23vw] leading-[0.9] uppercase sm:text-[9rem] lg:flex lg:gap-[0.45em] lg:text-[8.5vw]"
			>
				{#each motto as line (line)}
					<span class="block whitespace-nowrap">{line}</span>
				{/each}
			</p>
		</div>
	</section>

	<section id="area" class="scroll-mt-24 bg-white py-16 sm:py-24">
		<div class="page-container grid gap-10 lg:grid-cols-[20rem_minmax(0,1fr)] lg:gap-16">
			<div>
				{@render heading('Service area')}
				<p class="mt-5 text-lg leading-relaxed text-slate-700">{areaLead}</p>
			</div>
			<div>
				<ul
					class="text-ink font-display columns-2 gap-x-8 text-xl font-bold sm:columns-3 sm:text-2xl"
					aria-label="Towns served"
				>
					{#each serviceArea as town (town)}
						<li class="flex break-inside-avoid items-baseline gap-3 py-1.5">
							<span class="bg-truck h-1 w-3 shrink-0 -translate-y-1.5" aria-hidden="true"></span>
							{town}
						</li>
					{/each}
				</ul>
				<p class="mt-8 text-lg text-slate-700">
					{areaOutside}
					<a
						href={phone.href}
						class="text-ink font-bold whitespace-nowrap underline decoration-2 underline-offset-4"
						>Call {phone.display}</a
					> to check.
				</p>
			</div>
		</div>
	</section>

	<img
		src="/img/band_diesel_tall.webp"
		srcset="/img/band_diesel_tall.webp 800w, /img/band_diesel_wide.webp 1600w"
		sizes="100vw"
		alt="The drilling rig and trucks at a job site at sunset, headlights on"
		width="800"
		height="1000"
		class="aspect-[4/5] w-full object-cover sm:aspect-[16/9] lg:aspect-[21/9]"
		loading="lazy"
	/>

	<section id="about" class="scroll-mt-24 bg-white py-16 sm:py-24">
		<div class="page-container grid gap-8 lg:grid-cols-[20rem_minmax(0,1fr)] lg:gap-16">
			<div>{@render heading('About Travis Drilling')}</div>
			<p class="text-ink max-w-3xl text-2xl leading-snug sm:text-3xl sm:leading-snug">{about}</p>
		</div>
	</section>

	<section id="contact" class="bg-ink py-16 text-white sm:py-24">
		<div class="page-container">
			<h2 class="font-display text-3xl font-extrabold sm:text-4xl">Get an estimate</h2>
			<div class="bg-truck mt-4 h-1.5 w-14"></div>
			<p class="mt-5 text-lg text-slate-300">{estimateLead}</p>
			<a
				href={phone.href}
				class="font-poster mt-8 inline-block text-[20.5vw] leading-none whitespace-nowrap text-white hover:text-slate-300 sm:text-[9rem] lg:text-[12rem]"
			>
				<span class="sr-only">Call </span>{phone.display}
			</a>
			<p class="mt-6 flex flex-wrap items-center gap-x-2 text-slate-300">
				<span>Or email</span>
				<CopyEmailButton {email} tone="dark" textClass="font-bold" />
			</p>
		</div>
	</section>
</div>

<style>
	/* Truck red, taken from the rig and trucks in the photos. */
	.door {
		--truck: #b0261f;
	}
	.door :global(.bg-truck) {
		background-color: var(--truck);
	}
</style>

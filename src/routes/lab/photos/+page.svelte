<script lang="ts">
	// Design D, "Photos first": the quiet one. The five job photos carry the
	// page, full width and untouched; the words sit small and calm between them.
	import CallButton from '$lib/CallButton.svelte';
	import CopyEmailButton from '$lib/CopyEmailButton.svelte';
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

	const photo = 'aspect-[4/5] w-full object-cover sm:aspect-[16/9] lg:aspect-[21/9]';
</script>

<svelte:head>
	<title>Design D: Photos first | Travis Drilling LTD.</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<div class="bg-white">
	<img
		src="/img/frost_900.webp"
		srcset="/img/frost_900.webp 900w, /img/frost_hero.webp 1920w"
		sizes="100vw"
		alt="The Travis Drilling rig and trucks on a frosty morning at sunrise"
		width="900"
		height="675"
		class="aspect-[4/3] w-full object-cover sm:aspect-[16/9] lg:aspect-[21/9] lg:object-[50%_70%]"
		fetchpriority="high"
	/>

	<section class="mx-auto max-w-2xl px-5 py-12 sm:px-6 sm:py-20">
		<h1 class="font-display text-ink text-4xl font-extrabold sm:text-6xl">Travis Drilling LTD.</h1>
		<p class="mt-4 text-xl leading-relaxed text-slate-700">{lead}</p>
		<CallButton surface="light" class="mt-7 w-full sm:w-auto" />
	</section>

	<img
		src="/img/band_beef_tall.webp"
		srcset="/img/band_beef_tall.webp 800w, /img/band_beef_wide.webp 1500w"
		sizes="100vw"
		alt="Three of the Travis Drilling crew working at the rig under a clear sky"
		width="800"
		height="1000"
		class="{photo} lg:object-[50%_65%]"
		loading="lazy"
	/>

	<section id="services" class="mx-auto max-w-2xl scroll-mt-24 px-5 py-12 sm:px-6 sm:py-20">
		<h2 class="font-display text-ink text-2xl font-extrabold sm:text-3xl">What we do</h2>
		<p class="mt-3 text-lg leading-relaxed text-slate-700">{servicesLead}</p>
		<dl class="mt-8 border-t border-slate-300">
			{#each services as service (service.title)}
				<div class="border-b border-slate-300 py-4 sm:grid sm:grid-cols-[14rem_1fr] sm:gap-6">
					<dt class="text-ink text-lg font-bold">{service.title}</dt>
					<dd class="text-lg leading-relaxed text-slate-700">{service.description}</dd>
				</div>
			{/each}
		</dl>
	</section>

	<img
		src="/img/hilltop_rig.webp"
		alt="The Travis Drilling rig set up on a hilltop, seen from the air"
		width="1415"
		height="1300"
		class="{photo} object-[30%_20%] lg:object-[50%_22%]"
		loading="lazy"
	/>

	<section id="area" class="mx-auto max-w-2xl scroll-mt-24 px-5 py-12 sm:px-6 sm:py-20">
		<h2 class="font-display text-ink text-2xl font-extrabold sm:text-3xl">Service area</h2>
		<p class="mt-3 text-lg leading-relaxed text-slate-700">{areaLead}</p>
		<ul class="text-ink mt-6 columns-2 gap-x-8 text-lg sm:columns-3" aria-label="Towns served">
			{#each serviceArea as town (town)}
				<li class="break-inside-avoid py-1">{town}</li>
			{/each}
		</ul>
		<p class="mt-6 text-lg text-slate-700">
			{areaOutside}
			<a
				href={phone.href}
				class="text-brand-deep hover:text-ink font-bold whitespace-nowrap underline underline-offset-4"
				>Call {phone.display}</a
			> to check.
		</p>
	</section>

	<img
		src="/img/band_drill_tall.webp"
		srcset="/img/band_drill_tall.webp 800w, /img/band_drill_wide.webp 1600w"
		sizes="100vw"
		alt="The Travis Drilling rig at work beside a stand of poplars in winter, seen from the air"
		width="800"
		height="1000"
		class="{photo} object-[50%_80%] lg:object-[50%_75%]"
		loading="lazy"
	/>

	<section id="about" class="mx-auto max-w-2xl scroll-mt-24 px-5 py-12 sm:px-6 sm:py-20">
		<h2 class="font-display text-ink text-2xl font-extrabold sm:text-3xl">About Travis Drilling</h2>
		<p class="mt-3 text-lg leading-relaxed text-slate-700">{about}</p>
		<p
			class="font-display text-ink mt-10 flex flex-wrap items-center gap-x-4 gap-y-1 border-y border-slate-300 py-4 text-sm font-extrabold tracking-[0.22em] uppercase sm:text-base"
		>
			{#each motto as line, i (line)}
				{#if i > 0}<span class="bg-brand h-1.5 w-1.5" aria-hidden="true"></span>{/if}
				<span class="whitespace-nowrap">{line}</span>
			{/each}
		</p>
	</section>

	<img
		src="/img/band_diesel_tall.webp"
		srcset="/img/band_diesel_tall.webp 800w, /img/band_diesel_wide.webp 1600w"
		sizes="100vw"
		alt="The drilling rig and trucks at a job site at sunset, headlights on"
		width="800"
		height="1000"
		class={photo}
		loading="lazy"
	/>

	<section id="contact" class="mx-auto max-w-2xl px-5 py-12 sm:px-6 sm:py-20">
		<h2 class="font-display text-ink text-2xl font-extrabold sm:text-3xl">Get an estimate</h2>
		<p class="mt-3 text-lg leading-relaxed text-slate-700">{estimateLead}</p>
		<CallButton surface="light" class="mt-7 w-full sm:w-auto" />
		<p class="mt-5 flex flex-wrap items-center gap-x-2 text-slate-700">
			<span>Or email</span>
			<CopyEmailButton {email} textClass="font-bold" />
		</p>
	</section>
</div>

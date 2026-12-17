<script lang="ts">
	// Design C, "Sky": the logo's two colours at full strength. The logo blue
	// is the page itself, with heavy black capitals on it, like the logo.
	import { Phone } from 'lucide-svelte';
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
	import { email, phone } from '$lib/site';

	const mottoRatios = [2.47, 3.5, 1.52];
</script>

<svelte:head>
	<title>Design C: Sky | Travis Drilling LTD.</title>
	<meta name="robots" content="noindex" />
</svelte:head>

{#snippet heading(text: string)}
	<h2 class="font-display text-ink text-4xl font-black tracking-tight uppercase sm:text-5xl">
		{text}
	</h2>
	<div class="bg-ink mt-4 h-2 w-16"></div>
{/snippet}

<section class="bg-brand text-ink">
	<div
		class="page-container grid items-end gap-8 pt-10 pb-12 sm:pt-14 sm:pb-16 lg:grid-cols-2 lg:gap-16"
	>
		<h1 class="font-display mx-auto w-full max-w-md font-black tracking-[-0.02em] lg:max-w-none">
			<Fit tag="span" text="Travis" ratio={4.02} class="block" />
			<Fit tag="span" text="Drilling LTD." ratio={7.7} class="mt-[0.5vw] block" />
		</h1>
		<div class="lg:pb-3">
			<p class="text-xl leading-snug font-bold sm:text-2xl lg:max-w-md">{lead}</p>
			<a
				href={phone.href}
				class="bg-ink mt-6 inline-flex min-h-14 w-full items-center justify-center gap-2.5 rounded-md px-7 text-lg font-bold whitespace-nowrap text-white hover:bg-black focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#00bfff] focus-visible:outline-none sm:w-auto"
			>
				<Phone class="h-5 w-5" aria-hidden="true" />
				<span><span class="sr-only">Call </span>{phone.display}</span>
			</a>
		</div>
	</div>
</section>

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

<section id="services" class="scroll-mt-24 bg-white py-16 sm:py-24">
	<div class="page-container grid gap-10 lg:grid-cols-[22rem_minmax(0,1fr)] lg:gap-16">
		<div>
			{@render heading('What we do')}
			<p class="mt-5 text-lg leading-relaxed text-slate-700">{servicesLead}</p>
		</div>
		<ul class="border-ink grid gap-x-10 border-t-4 sm:grid-cols-2">
			{#each services as service (service.title)}
				<li class="border-ink border-b-2 py-6">
					<h3 class="font-display text-ink text-[1.375rem] font-extrabold sm:text-2xl">
						{service.title}
					</h3>
					<p class="mt-1.5 text-lg leading-relaxed text-slate-700">{service.description}</p>
				</li>
			{/each}
		</ul>
	</div>
</section>

<section id="area" class="bg-brand text-ink scroll-mt-24 py-16 sm:py-24">
	<div class="page-container grid gap-10 lg:grid-cols-[22rem_minmax(0,1fr)] lg:gap-16">
		<div>
			{@render heading('Service area')}
			<p class="mt-5 text-lg leading-relaxed font-bold">{areaLead}</p>
		</div>
		<div>
			<ul
				class="font-display columns-2 gap-x-8 text-xl font-extrabold sm:columns-3 sm:text-2xl"
				aria-label="Towns served"
			>
				{#each serviceArea as town (town)}
					<li class="break-inside-avoid border-b-2 border-black/80 py-2">{town}</li>
				{/each}
			</ul>
			<p class="mt-8 text-lg font-bold">
				{areaOutside}
				<a href={phone.href} class="whitespace-nowrap underline decoration-2 underline-offset-4"
					>Call {phone.display}</a
				> to check.
			</p>
		</div>
	</div>
</section>

<img
	src="/img/band_beef_tall.webp"
	srcset="/img/band_beef_tall.webp 800w, /img/band_beef_wide.webp 1500w"
	sizes="100vw"
	alt="Three of the Travis Drilling crew working at the rig under a clear sky"
	width="800"
	height="1000"
	class="aspect-[4/5] w-full object-cover sm:aspect-[16/9] lg:aspect-[21/9] lg:object-[50%_65%]"
	loading="lazy"
/>

<section id="about" class="scroll-mt-24 bg-white py-16 sm:py-24">
	<div class="page-container grid gap-8 lg:grid-cols-[22rem_minmax(0,1fr)] lg:gap-16">
		<div>{@render heading('About Travis Drilling')}</div>
		<p class="text-ink max-w-3xl text-2xl leading-snug sm:text-3xl sm:leading-snug">{about}</p>
	</div>
</section>

<section class="bg-brand text-ink">
	<div class="page-container py-12 sm:py-16">
		<div class="max-w-md lg:max-w-xl">
			{#each motto as line, i (line)}
				<Fit text={line} ratio={mottoRatios[i]} class="font-poster" />
			{/each}
		</div>
	</div>
</section>

<section id="contact" class="bg-ink py-16 text-white sm:py-24">
	<div class="page-container">
		<h2 class="font-display text-4xl font-black tracking-tight uppercase sm:text-5xl">
			Get an estimate
		</h2>
		<div class="bg-brand mt-4 h-2 w-16"></div>
		<p class="mt-5 text-lg text-slate-300">{estimateLead}</p>
		<a
			href={phone.href}
			class="font-poster text-brand mt-8 inline-block text-[20.5vw] leading-none whitespace-nowrap hover:text-white sm:text-[9rem] lg:text-[12rem]"
		>
			<span class="sr-only">Call </span>{phone.display}
		</a>
		<p class="mt-6 flex flex-wrap items-center gap-x-2 text-slate-300">
			<span>Or email</span>
			<CopyEmailButton {email} tone="dark" textClass="font-bold" />
		</p>
	</div>
</section>

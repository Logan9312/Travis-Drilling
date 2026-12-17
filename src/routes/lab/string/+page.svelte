<script lang="ts">
	// Design E, "Drill string": the logo's idea made into the page. The stem
	// of the T in the logo is a drill string; here it runs down the whole page
	// and reaches water at the bottom, where the phone number is.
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
</script>

<svelte:head>
	<title>Design E: Drill string | Travis Drilling LTD.</title>
	<meta name="robots" content="noindex" />
</svelte:head>

{#snippet tick()}
	<span
		class="bg-brand absolute top-[0.95rem] -left-9 h-1.5 w-6 sm:-left-16 sm:w-12"
		aria-hidden="true"
	></span>
{/snippet}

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

<div class="bg-white">
	<div class="page-container">
		<div class="relative pt-10 pb-16 pl-9 sm:pt-14 sm:pb-24 sm:pl-16">
			<!-- The drill string -->
			<span class="bg-ink absolute top-0 bottom-0 left-0 w-1.5" aria-hidden="true"></span>

			<section class="relative">
				{@render tick()}
				<h1 class="font-display text-ink text-4xl font-extrabold sm:text-6xl lg:text-7xl">
					Travis Drilling <span class="text-brand-deep">LTD.</span>
				</h1>
				<p class="mt-4 max-w-xl text-xl leading-relaxed text-slate-700">{lead}</p>
				<CallButton surface="light" class="mt-7 w-full sm:w-auto" />
			</section>

			<section id="services" class="relative mt-16 scroll-mt-24 sm:mt-24">
				{@render tick()}
				<h2 class="font-display text-ink text-3xl font-extrabold sm:text-4xl">What we do</h2>
				<p class="mt-4 max-w-xl text-lg leading-relaxed text-slate-700">{servicesLead}</p>
				<ul class="border-ink mt-8 grid gap-x-10 border-t-2 sm:grid-cols-2 lg:grid-cols-3">
					{#each services as service (service.title)}
						<li class="border-b border-slate-300 py-5">
							<h3 class="font-display text-ink text-xl font-extrabold">{service.title}</h3>
							<p class="mt-1 text-lg leading-relaxed text-slate-700">{service.description}</p>
						</li>
					{/each}
				</ul>
			</section>

			<section id="area" class="relative mt-16 scroll-mt-24 sm:mt-24">
				{@render tick()}
				<div class="grid gap-8 lg:grid-cols-2 lg:gap-14">
					<div>
						<h2 class="font-display text-ink text-3xl font-extrabold sm:text-4xl">Service area</h2>
						<p class="mt-4 text-lg leading-relaxed text-slate-700">{areaLead}</p>
						<ul
							class="text-ink font-display mt-6 columns-2 gap-x-6 text-lg font-bold sm:text-xl"
							aria-label="Towns served"
						>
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
					</div>
					<img
						src="/img/hilltop_rig.webp"
						alt="The Travis Drilling rig set up on a hilltop, seen from the air"
						width="1415"
						height="1300"
						class="aspect-[4/3] w-full object-cover object-[40%_20%] lg:aspect-auto lg:h-full"
						loading="lazy"
					/>
				</div>
			</section>

			<section id="about" class="relative mt-16 scroll-mt-24 sm:mt-24">
				{@render tick()}
				<div class="grid gap-8 lg:grid-cols-2 lg:gap-14">
					<div>
						<h2 class="font-display text-ink text-3xl font-extrabold sm:text-4xl">
							About Travis Drilling
						</h2>
						<p class="mt-4 text-lg leading-relaxed text-slate-700">{about}</p>
						<p class="font-poster text-ink mt-8 text-[17vw] leading-[0.9] uppercase sm:text-8xl">
							{#each motto as line (line)}
								<span class="block whitespace-nowrap">{line}</span>
							{/each}
						</p>
					</div>
					<img
						src="/img/band_beef_tall.webp"
						alt="Three of the Travis Drilling crew working at the rig under a clear sky"
						width="800"
						height="1000"
						class="aspect-[4/5] w-full object-cover lg:aspect-auto lg:h-full"
						loading="lazy"
					/>
				</div>
			</section>

			<!-- The bit, breaking into the water -->
			<svg
				viewBox="0 0 40 50"
				class="text-ink absolute bottom-0 left-[3px] z-10 w-9 -translate-x-1/2 translate-y-[62%] sm:w-11"
				aria-hidden="true"
			>
				<path fill="currentColor" d="M14 0h12v9h5l5 17-5 6-2 9-4 9-5-6-5 6-4-9-2-9-5-6 5-17h5z" />
			</svg>
		</div>
	</div>
</div>

<!-- Water -->
<section id="contact" class="bg-brand text-ink">
	<div class="page-container">
		<div class="pt-16 pb-16 pl-9 sm:pt-20 sm:pb-24 sm:pl-16">
			<h2 class="font-display text-3xl font-extrabold sm:text-4xl">Get an estimate</h2>
			<p class="mt-4 text-lg font-bold">{estimateLead}</p>
			<a
				href={phone.href}
				class="font-poster mt-6 inline-block text-[18.5vw] leading-none whitespace-nowrap hover:text-white sm:text-[9rem] lg:text-[12rem]"
			>
				<span class="sr-only">Call </span>{phone.display}
			</a>
			<p class="mt-5 flex flex-wrap items-center gap-x-2">
				<span>Or email</span>
				<CopyEmailButton {email} textClass="font-bold !text-ink" />
			</p>
		</div>
	</div>
</section>

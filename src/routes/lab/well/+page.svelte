<script lang="ts">
	import { ArrowDown, Phone } from 'lucide-svelte';
	import CallButton from '$lib/CallButton.svelte';
	import CopyEmailButton from '$lib/CopyEmailButton.svelte';
	import { email, phone } from '$lib/site';
	import { copy, serviceArea, services } from '../content';
	import Bore from './Bore.svelte';
</script>

<svelte:head>
	<title>C: Well | Travis Drilling LTD.</title>
</svelte:head>

<div class="well">
	<!-- The surface. Only ever cropped from the top, so the mast stays put. -->
	<picture>
		<source media="(min-width: 48rem)" srcset="/img/hilltop_surface.webp" />
		<img
			src="/img/hilltop_surface_portrait.webp"
			alt="The Travis Drilling rig set up on a grassy hilltop, seen from the air late in the day"
			width="780"
			height="690"
			fetchpriority="high"
			class="border-ink block aspect-[780/690] max-h-[52svh] w-full border-b-[3px] object-cover object-bottom md:aspect-[1410/640] md:max-h-[56svh]"
		/>
	</picture>

	<!-- Below ground -->
	<div class="relative">
		<Bore />

		<section class="well-col bg-white pt-8 pb-16 md:pt-12 md:pb-24">
			<h1 class="font-display text-5xl font-extrabold sm:text-6xl lg:text-7xl xl:text-8xl">
				{copy.name}
			</h1>
			<p class="mt-5 max-w-xl text-xl leading-relaxed text-slate-700">{copy.heroLead}</p>
			<div class="mt-7 flex flex-col gap-x-6 gap-y-2 sm:flex-row sm:items-center">
				<CallButton surface="light" />
				<a
					href="#services"
					class="decoration-ink inline-flex min-h-12 items-center justify-center gap-2 text-lg font-bold underline decoration-[3px] underline-offset-8"
				>
					{copy.heroLink}
					<ArrowDown class="h-5 w-5" aria-hidden="true" />
				</a>
			</div>
		</section>

		<section id="services" class="well-col relative scroll-mt-20 bg-slate-100 py-16 md:py-24">
			<svg class="well-seam text-slate-100" viewBox="0 0 1440 32" preserveAspectRatio="none">
				<path fill="currentColor" d="M0 18C120 6 260 26 420 16S700 4 880 14s300 14 560-4v22H0z" />
			</svg>

			<div
				class="grid max-w-6xl gap-x-12 gap-y-10 lg:grid-cols-[minmax(0,1fr)_20rem] xl:grid-cols-[minmax(0,1fr)_24rem]"
			>
				<div>
					<h2 class="well-mark font-display text-3xl font-extrabold sm:text-5xl">
						{copy.servicesTitle}
					</h2>
					<p class="mt-4 max-w-xl text-lg leading-relaxed text-slate-700">{copy.servicesLead}</p>

					<ul class="mt-8 border-t border-slate-400">
						{#each services as service (service.title)}
							<li class="flex gap-4 border-b border-slate-400 py-5 sm:gap-5">
								<service.icon
									class="mt-0.5 h-7 w-7 shrink-0"
									strokeWidth={1.75}
									aria-hidden="true"
								/>
								<div>
									<h3 class="font-display text-xl font-bold">{service.title}</h3>
									<p class="mt-1 leading-relaxed text-slate-700">{service.description}</p>
								</div>
							</li>
						{/each}
					</ul>
				</div>

				<div class="relative aspect-[4/5] lg:aspect-auto">
					<img
						src="/img/crew_600.webp"
						srcset="/img/crew_600.webp 600w, /img/crew_900.webp 900w"
						sizes="(min-width: 64rem) 24rem, 80vw"
						alt="Three Travis Drilling crew members in blue coveralls working at the base of the drill mast"
						width="600"
						height="800"
						loading="lazy"
						class="absolute inset-0 h-full w-full object-cover object-[50%_65%]"
					/>
				</div>
			</div>
		</section>

		<section id="area" class="well-col relative scroll-mt-20 bg-slate-200 py-16 md:py-24">
			<svg class="well-seam text-slate-200" viewBox="0 0 1440 32" preserveAspectRatio="none">
				<path fill="currentColor" d="M0 10c180 14 320-6 520 4s300 14 490 2 290-14 430 0v16H0z" />
			</svg>

			<div class="max-w-6xl">
				<h2 class="well-mark font-display text-3xl font-extrabold sm:text-5xl">
					{copy.areaTitle}
				</h2>
				<p class="mt-4 max-w-xl text-lg leading-relaxed text-slate-700">{copy.areaLead}</p>

				<ul
					class="mt-8 columns-2 gap-x-4 text-[1.0625rem] font-bold sm:columns-3 sm:gap-x-8 sm:text-lg lg:columns-4"
					aria-label="Towns served"
				>
					{#each serviceArea as town (town)}
						<li class="flex break-inside-avoid items-center gap-2 py-1.5 sm:gap-3">
							<span class="bg-ink h-[3px] w-2 sm:w-3 shrink-0" aria-hidden="true"></span>
							{town}
						</li>
					{/each}
				</ul>

				<p class="mt-8 text-lg text-slate-800">
					{copy.areaOutside}
					<a
						href={phone.href}
						class="decoration-ink font-bold whitespace-nowrap underline decoration-2 underline-offset-4"
						>Call {phone.display}</a
					> to check.
				</p>
			</div>
		</section>

		<section id="about" class="well-col relative scroll-mt-20 bg-slate-300 py-16 md:py-24">
			<svg class="well-seam text-slate-300" viewBox="0 0 1440 32" preserveAspectRatio="none">
				<path fill="currentColor" d="M0 20c140-10 300 2 460-8s300 12 480-2 320 12 500 4v18H0z" />
			</svg>

			<div class="grid max-w-6xl items-center gap-x-12 gap-y-8 lg:grid-cols-2">
				<div>
					<h2 class="well-mark font-display text-3xl font-extrabold sm:text-5xl">
						{copy.aboutTitle}
					</h2>
					<p class="mt-5 max-w-xl text-lg leading-relaxed text-slate-800 sm:text-xl">
						{copy.aboutBody}
					</p>
				</div>
				<img
					src="/img/treeline_800.webp"
					srcset="/img/treeline_800.webp 800w, /img/treeline_1600.webp 1600w"
					sizes="(min-width: 64rem) 40vw, 80vw"
					alt="The Travis Drilling rig and trucks set up beside a stand of poplar in the snow, with the crew working at the mast"
					width="800"
					height="600"
					loading="lazy"
					class="aspect-[4/3] w-full object-cover"
				/>
			</div>
		</section>

		<!-- Water. The only flat line on the page, and the only blue. -->
		<section id="contact" class="well-col well-water bg-brand pt-14 pb-24 md:pt-20 md:pb-32">
			<h2 class="well-mark font-display text-3xl font-extrabold sm:text-5xl">
				{copy.estimateTitle}
			</h2>
			<p class="mt-4 max-w-xl text-xl leading-relaxed">{copy.estimateLead}</p>

			<div class="mt-8 flex flex-col items-start gap-4">
				<a
					href={phone.href}
					class="bg-ink focus-visible:outline-ink inline-flex min-h-14 w-full items-center justify-center gap-2.5 rounded-md px-7 text-lg font-bold whitespace-nowrap text-white hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 sm:w-auto"
				>
					<Phone class="h-5 w-5" aria-hidden="true" />
					<span><span class="sr-only">Call </span>{phone.display}</span>
				</a>
				<p class="flex flex-wrap items-center gap-x-2">
					<span>{copy.orEmail}</span>
					<CopyEmailButton {email} textClass="font-bold text-ink" />
				</p>
			</div>
		</section>
	</div>
</div>

<script lang="ts">
	import { ArrowDown } from 'lucide-svelte';
	import CallButton from '$lib/CallButton.svelte';
	import CopyEmailButton from '$lib/CopyEmailButton.svelte';
	import { email, phone } from '$lib/site';
	import { copy, serviceArea, services } from '../content';
</script>

<svelte:head>
	<title>A: Signboard | Travis Drilling LTD.</title>
</svelte:head>

<!-- Hero: the logo's own layout at page width. Blue bar, name, blue bar. -->
<section class="sb-page pt-2 lg:pt-3">
	<div class="sb-measure">
		<div class="bg-brand h-3 sm:h-4 lg:h-6" aria-hidden="true"></div>

		<div class="grid gap-x-8 pt-[2.4cqw] pb-[2.6cqw] lg:grid-cols-12">
			<h1 class="contents">
				<span class="sb-black -ml-[0.024em] block text-[21cqw] lg:col-span-12">Travis</span>
				<span
					class="sb-light mt-[1.4cqw] block text-right text-[8.6cqw] lg:col-span-7 lg:col-start-6 lg:row-start-2 lg:text-[7.4cqw]"
				>
					Drilling <span class="lg:block">LTD.</span>
				</span>
			</h1>

			<div class="mt-7 lg:col-span-5 lg:row-start-2 lg:mt-[1.6cqw]">
				<p class="max-w-md text-xl leading-snug sm:text-2xl">{copy.heroLead}</p>
				<div class="mt-6 flex flex-col gap-x-5 gap-y-2 sm:flex-row sm:items-center">
					<CallButton surface="light" />
					<a
						href="#services"
						class="decoration-brand inline-flex min-h-12 items-center justify-center gap-2 text-lg font-bold underline decoration-4 underline-offset-8"
					>
						{copy.heroLink}
						<ArrowDown class="h-5 w-5" aria-hidden="true" />
					</a>
				</div>
			</div>
		</div>

		<div class="bg-brand h-3 sm:h-4 lg:h-6" aria-hidden="true"></div>

		<picture>
			<source
				media="(min-width: 48rem)"
				srcset="/img/treeline_wide_960.webp 960w, /img/treeline_wide.webp 1920w"
				sizes="(min-width: 96rem) 90rem, 94vw"
			/>
			<img
				src="/img/treeline_800.webp"
				alt="The Travis Drilling rig and trucks set up beside a stand of poplar in the snow, with the crew working at the mast"
				width="800"
				height="600"
				fetchpriority="high"
				class="mt-3 aspect-[4/3] w-full object-cover sm:mt-4 md:aspect-[2/1]"
			/>
		</picture>
	</div>
</section>

<!-- Services: a ledger. Wide title, one factual line. -->
<section id="services" class="sb-page scroll-mt-24 pt-20 pb-20 lg:pt-28 lg:pb-28">
	<div class="sb-measure">
		<div class="grid items-end gap-x-8 gap-y-5 lg:grid-cols-12">
			<h2 class="sb-black text-[clamp(2.6rem,7cqw,6.75rem)] lg:col-span-7">
				{copy.servicesTitle}
			</h2>
			<p class="max-w-xl text-xl leading-snug lg:col-span-5 lg:pb-1">{copy.servicesLead}</p>
		</div>

		<div class="mt-10 grid gap-x-8 gap-y-10 lg:mt-14 lg:grid-cols-12">
			<ul class="border-ink border-t-4 lg:col-span-8">
				{#each services as service (service.title)}
					<li
						class="border-ink grid gap-x-8 gap-y-1.5 border-b-2 py-6 sm:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] sm:items-baseline lg:py-7"
					>
						<h3 class="sb-wide text-2xl leading-tight lg:text-[1.7rem]">{service.title}</h3>
						<p class="text-lg leading-relaxed text-slate-700">{service.description}</p>
					</li>
				{/each}
			</ul>

			<div class="relative aspect-[3/4] lg:col-span-4 lg:aspect-auto">
				<img
					src="/img/crew_600.webp"
					srcset="/img/crew_600.webp 600w, /img/crew_900.webp 900w"
					sizes="(min-width: 64rem) 30vw, 94vw"
					alt="Three Travis Drilling crew members in blue coveralls working at the base of the drill mast"
					width="600"
					height="800"
					loading="lazy"
					class="absolute inset-0 h-full w-full object-cover"
				/>
			</div>
		</div>
	</div>
</section>

<!-- Service area: the towns as one run of lettering, home base in blue. -->
<section id="area" class="bg-ink scroll-mt-20 text-white">
	<div class="sb-page py-20 lg:py-28">
		<div class="sb-measure">
			<h2 class="sb-black text-[clamp(2.6rem,7cqw,6.75rem)]">{copy.areaTitle}</h2>
			<p class="mt-6 max-w-2xl text-xl leading-snug text-slate-300">{copy.areaLead}</p>

			<ul
				class="sb-wide mt-10 text-[clamp(1.6rem,4.35cqw,4.25rem)] leading-[1.14] lg:mt-12"
				aria-label="Towns served"
			>
				{#each serviceArea as town, i (town)}
					<li class="inline">
						<span class="whitespace-nowrap {i === 0 ? 'text-brand' : ''}">{town}</span><span
							class="text-slate-500"
							aria-hidden="true">{i < serviceArea.length - 1 ? ', ' : '.'}</span
						>
					</li>
				{/each}
			</ul>

			<p class="mt-10 text-xl text-slate-300 lg:mt-12">
				{copy.areaOutside}
				<a
					href={phone.href}
					class="text-brand font-bold whitespace-nowrap underline underline-offset-4 hover:text-white"
					>Call {phone.display}</a
				> to check.
			</p>
		</div>
	</div>
</section>

<!-- About -->
<section id="about" class="sb-page scroll-mt-24 py-20 lg:py-28">
	<div class="sb-measure">
		<div class="grid gap-x-8 gap-y-6 lg:grid-cols-12">
			<h2 class="sb-black text-[clamp(2.6rem,7cqw,6.75rem)] lg:col-span-7">{copy.aboutTitle}</h2>
			<p class="max-w-xl text-xl leading-relaxed lg:col-span-5 lg:text-[1.4rem]">
				{copy.aboutBody}
			</p>
		</div>

		<img
			src="/img/hilltop_rig.webp"
			alt="The Travis Drilling rig set up on a grassy hilltop at a farm, seen from the air late in the day"
			width="1415"
			height="1300"
			loading="lazy"
			class="mt-12 aspect-[3/2] w-full object-cover object-[50%_12%] lg:mt-16 lg:aspect-[2/1]"
		/>
	</div>
</section>

<!-- Estimate: a blue bar the size of a section, and the number at full width. -->
<section id="contact" class="bg-brand">
	<div class="sb-page py-16 lg:py-24">
		<div class="sb-measure">
			<h2 class="sb-black text-[clamp(2.6rem,7cqw,6.75rem)]">{copy.estimateTitle}</h2>
			<p class="mt-6 max-w-2xl text-xl leading-snug lg:text-2xl">{copy.estimateLead}</p>
			<a
				href={phone.href}
				class="sb-black decoration-ink focus-visible:outline-ink mt-10 block w-fit -ml-[0.03em] text-[10.6cqw] whitespace-nowrap underline decoration-transparent decoration-[0.06em] underline-offset-[0.12em] hover:decoration-current focus-visible:outline-4 focus-visible:outline-offset-4 lg:mt-14"
			>
				<span class="sr-only">Call </span>{phone.display}
			</a>
		</div>
	</div>
	<div class="bg-ink border-b border-white/15 text-white">
		<p class="sb-page flex flex-wrap items-center gap-x-3 py-5 text-lg">
			<span>{copy.orEmail}</span>
			<CopyEmailButton {email} tone="dark" textClass="font-bold text-lg" />
		</p>
	</div>
</section>

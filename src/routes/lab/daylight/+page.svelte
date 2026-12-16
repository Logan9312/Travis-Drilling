<script lang="ts">
	import { ArrowDown } from 'lucide-svelte';
	import CallButton from '$lib/CallButton.svelte';
	import CopyEmailButton from '$lib/CopyEmailButton.svelte';
	import { email, phone } from '$lib/site';
	import { copy, serviceArea, services } from '../content';

	// Every section after the opening shot is the same spread: the photo holds
	// the left of the screen while its words scroll past on black.
	const spread = 'lg:grid lg:grid-cols-[55fr_45fr] scroll-mt-14 lg:scroll-mt-16';
	const plate = 'lg:sticky lg:top-16 lg:h-[calc(100svh-4rem)]';
	const words =
		'flex flex-col justify-center px-5 py-14 sm:px-8 sm:py-16 lg:min-h-[calc(100svh-4rem)] lg:px-12 lg:py-20 xl:px-20';
</script>

<svelte:head>
	<title>B: Daylight | Travis Drilling LTD.</title>
</svelte:head>

<!-- Opening shot: first light. The photo is left clear; the name sits under it. -->
<section class="flex h-[calc(100svh-7.5rem)] min-h-[32rem] flex-col lg:h-[calc(100svh-4rem)]">
	<picture class="relative min-h-0 flex-1">
		<source media="(min-width: 48rem)" srcset="/img/frost_hero.webp" />
		<img
			src="/img/frost_hero_portrait.webp"
			alt="Travis Drilling's rig and trucks on a frosted field at sunrise"
			width="800"
			height="1200"
			fetchpriority="high"
			class="absolute inset-0 h-full w-full object-cover object-[50%_50%] md:object-[50%_22%]"
		/>
	</picture>

	<div
		class="grid gap-x-12 gap-y-3 px-5 py-6 sm:px-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:items-end lg:px-10 lg:py-9"
	>
		<h1 class="dl-display text-[2.6rem] leading-[1.02] sm:text-6xl xl:text-7xl">{copy.name}</h1>
		<div>
			<p class="max-w-md text-lg leading-snug text-slate-200 lg:text-xl">{copy.heroLead}</p>
			<div class="mt-3 flex items-center gap-6 lg:mt-5">
				<div class="hidden lg:block"><CallButton /></div>
				<a
					href="#services"
					class="decoration-brand inline-flex min-h-11 items-center gap-2 text-lg font-bold underline decoration-2 underline-offset-8"
				>
					{copy.heroLink}
					<ArrowDown class="h-5 w-5" aria-hidden="true" />
				</a>
			</div>
		</div>
	</div>
</section>

<!-- Morning: the rig at work. -->
<section id="services" class="{spread} border-t border-white/10">
	<div class={plate}>
		<img
			src="/img/treeline_800.webp"
			srcset="/img/treeline_800.webp 800w, /img/treeline_1600.webp 1600w"
			sizes="(min-width: 64rem) 78vw, 100vw"
			alt="The Travis Drilling rig and trucks set up beside a stand of poplar in the snow, with the crew working at the mast"
			width="800"
			height="600"
			loading="lazy"
			class="aspect-[4/3] h-full w-full object-cover object-[50%_50%] lg:aspect-auto"
		/>
	</div>
	<div class={words}>
		<div class="max-w-xl">
			<h2 class="dl-display text-4xl sm:text-5xl">{copy.servicesTitle}</h2>
			<p class="mt-4 text-lg leading-relaxed text-slate-300">{copy.servicesLead}</p>

			<ul class="mt-8 border-t border-white/15">
				{#each services as service (service.title)}
					<li class="flex gap-5 border-b border-white/15 py-5">
						<service.icon
							class="text-brand mt-1 h-6 w-6 shrink-0"
							strokeWidth={1.75}
							aria-hidden="true"
						/>
						<div>
							<h3 class="dl-display text-xl">{service.title}</h3>
							<p class="mt-1 leading-relaxed text-slate-300">{service.description}</p>
						</div>
					</li>
				{/each}
			</ul>
		</div>
	</div>
</section>

<!-- Afternoon: the country they work in. -->
<section id="area" class="{spread} border-t border-white/10">
	<div class={plate}>
		<img
			src="/img/hilltop_rig.webp"
			alt="The Travis Drilling rig set up on a grassy hilltop at a farm, seen from the air late in the day"
			width="1415"
			height="1300"
			loading="lazy"
			class="aspect-[4/3] h-full w-full object-cover object-[0%_30%] lg:aspect-auto lg:object-[12%_50%]"
		/>
	</div>
	<div class={words}>
		<div class="max-w-xl">
			<h2 class="dl-display text-4xl sm:text-5xl">{copy.areaTitle}</h2>
			<p class="mt-4 text-lg leading-relaxed text-slate-300">{copy.areaLead}</p>

			<ul class="mt-8 columns-2 gap-x-8 text-lg font-bold" aria-label="Towns served">
				{#each serviceArea as town (town)}
					<li class="flex break-inside-avoid items-center gap-3 py-1.5">
						<span class="bg-brand h-1.5 w-1.5 shrink-0 rounded-full" aria-hidden="true"></span>
						{town}
					</li>
				{/each}
			</ul>

			<p class="mt-8 text-lg leading-relaxed text-slate-300">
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

<!-- Midday: the crew. -->
<section id="about" class="{spread} border-t border-white/10">
	<div class={plate}>
		<img
			src="/img/crew_600.webp"
			srcset="/img/crew_600.webp 600w, /img/crew_900.webp 900w"
			sizes="(min-width: 64rem) 55vw, 100vw"
			alt="Three Travis Drilling crew members in blue coveralls working at the base of the drill mast"
			width="600"
			height="800"
			loading="lazy"
			class="aspect-[4/5] h-full w-full object-cover object-[50%_70%] lg:aspect-auto"
		/>
	</div>
	<div class={words}>
		<div class="max-w-xl">
			<h2 class="dl-display text-4xl sm:text-5xl">{copy.aboutTitle}</h2>
			<p class="mt-6 text-xl leading-relaxed text-slate-200">{copy.aboutBody}</p>
		</div>
	</div>
</section>

<!-- Last light: the call. -->
<section id="contact" class="{spread} border-t border-white/10">
	<div class={plate}>
		<img
			src="/img/sunset_800.webp"
			srcset="/img/sunset_800.webp 800w, /img/sunset_1600.webp 1600w"
			sizes="(min-width: 64rem) 60vw, 100vw"
			alt="Travis Drilling's trucks and drill mast on a snowy field as the sun sets behind them"
			width="800"
			height="745"
			loading="lazy"
			class="aspect-[4/3] h-full w-full object-cover object-[60%_55%] lg:aspect-auto"
		/>
	</div>
	<div class={words}>
		<div class="max-w-xl">
			<h2 class="dl-display text-4xl sm:text-5xl">{copy.estimateTitle}</h2>
			<p class="mt-4 text-xl leading-relaxed text-slate-200">{copy.estimateLead}</p>
			<div class="mt-8 flex flex-col items-start gap-5">
				<CallButton class="w-full sm:w-auto" />
				<p class="flex flex-wrap items-center gap-x-2 text-slate-300">
					<span>{copy.orEmail}</span>
					<CopyEmailButton {email} tone="dark" textClass="font-bold" />
				</p>
			</div>
		</div>
	</div>
</section>

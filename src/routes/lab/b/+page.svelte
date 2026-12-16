<script lang="ts">
	import { ArrowDown } from 'lucide-svelte';
	import CallButton from '$lib/CallButton.svelte';
	import CopyEmailButton from '$lib/CopyEmailButton.svelte';
	import SectionHeading from '$lib/SectionHeading.svelte';
	import { email, phone } from '$lib/site';
	import { services, serviceArea } from '../content';
</script>

<svelte:head>
	<title>Design B: Split | Travis Drilling LTD.</title>
</svelte:head>

<!-- Hero: words on solid ink, the lettered truck shown plain beside them -->
<section class="bg-ink relative">
	<div class="page-container lg:grid lg:min-h-[80svh] lg:grid-cols-2">
		<div class="flex flex-col justify-center pt-28 pb-12 lg:py-32 lg:pr-14">
			<h1
				class="font-display text-5xl font-extrabold tracking-tight text-white sm:text-7xl lg:text-6xl xl:text-7xl"
			>
				Travis Drilling <span class="text-brand">LTD.</span>
			</h1>

			<p class="mt-6 max-w-xl text-lg leading-relaxed text-slate-200 sm:text-xl">
				Water well drilling and service for farms and homes around Onoway, Alberta.
			</p>

			<div class="mt-9 flex flex-col gap-3 sm:flex-row">
				<CallButton />
				<a
					href="#services"
					class="focus-visible:ring-offset-ink inline-flex min-h-14 items-center justify-center gap-2 rounded-md px-3 text-lg font-bold text-white underline decoration-white/50 underline-offset-[6px] hover:decoration-white focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:outline-none"
				>
					Our services
					<ArrowDown class="h-5 w-5" aria-hidden="true" />
				</a>
			</div>
		</div>
	</div>

	<div class="relative aspect-[4/3] lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-1/2">
		<img
			src="/img/treeline_800.webp"
			srcset="/img/treeline_800.webp 800w, /img/treeline_1600.webp 1600w"
			sizes="(min-width: 64rem) 50vw, 100vw"
			alt="The Travis Drilling rig and crew drilling at the edge of a snowy stand of trees"
			width="800"
			height="600"
			fetchpriority="high"
			class="absolute inset-0 h-full w-full object-cover object-[45%_center]"
		/>
		<!-- Only where the nav overlays the photo -->
		<div
			class="from-ink/70 absolute inset-x-0 top-0 hidden h-32 bg-gradient-to-b to-transparent lg:block"
			aria-hidden="true"
		></div>
	</div>
</section>

<!-- Services: the list, with the crew at work beside it -->
<section id="services" class="scroll-mt-20 bg-white py-16 sm:py-24 lg:scroll-mt-24">
	<div
		class="page-container lg:grid lg:grid-cols-[minmax(0,1fr)_21rem] lg:gap-14 xl:grid-cols-[minmax(0,1fr)_26rem] xl:gap-20"
	>
		<div>
			<SectionHeading title="What we do">
				Drilling, servicing, and maintaining water wells for agricultural and residential
				properties.
			</SectionHeading>

			<ul class="mt-10 grid gap-x-10 border-t border-slate-200 sm:grid-cols-2">
				{#each services as service (service.title)}
					<li class="flex gap-5 border-b border-slate-200 py-6">
						<div class="text-brand-deep mt-0.5 shrink-0">
							<service.icon class="h-7 w-7" strokeWidth={1.75} aria-hidden="true" />
						</div>
						<div>
							<h3 class="font-display text-ink text-xl font-bold">{service.title}</h3>
							<p class="mt-1.5 leading-relaxed text-slate-600">{service.description}</p>
						</div>
					</li>
				{/each}
			</ul>
		</div>

		<img
			src="/img/crew_600.webp"
			srcset="/img/crew_600.webp 600w, /img/crew_900.webp 900w"
			sizes="(min-width: 80rem) 26rem, (min-width: 64rem) 21rem, 100vw"
			alt="Three Travis Drilling crew members in coveralls working at the base of the rig's mast"
			width="600"
			height="800"
			class="mt-12 aspect-[4/5] w-full object-cover object-[center_70%] sm:aspect-[3/2] lg:mt-0 lg:aspect-auto lg:h-full lg:object-center"
			loading="lazy"
		/>
	</div>
</section>

<!-- Service area -->
<section id="area" class="scroll-mt-20 bg-slate-50 py-16 sm:py-24 lg:scroll-mt-24">
	<div class="page-container">
		<SectionHeading title="Service area">
			Based in Onoway. We work in these communities and nearby areas:
		</SectionHeading>

		<ul
			class="text-ink mt-10 columns-2 gap-x-10 text-lg font-semibold sm:columns-3 lg:columns-5"
			aria-label="Towns served"
		>
			{#each serviceArea as town (town)}
				<li class="flex break-inside-avoid items-center gap-3 py-1.5">
					<span class="bg-brand h-1.5 w-1.5 shrink-0 rounded-full" aria-hidden="true"></span>
					{town}
				</li>
			{/each}
		</ul>
		<p class="mt-8 text-lg text-slate-700">
			Outside these towns? We cover the surrounding area too.
			<a
				href={phone.href}
				class="text-brand-deep hover:text-ink font-bold whitespace-nowrap underline underline-offset-4"
				>Call {phone.display}</a
			> to check.
		</p>
	</div>
</section>

<!-- About: the country they work in, edge to edge, then the facts -->
<section id="about" class="scroll-mt-20 bg-white lg:scroll-mt-24">
	<img
		src="/img/hilltop_960.webp"
		srcset="/img/hilltop_960.webp 960w, /img/hilltop_hero.webp 1920w"
		sizes="100vw"
		alt="The Travis Drilling rig set up on a grass hilltop above a farmyard, seen from the air"
		width="960"
		height="624"
		class="aspect-[4/3] w-full object-cover object-[38%_30%] sm:aspect-[21/9] sm:object-[center_30%]"
		loading="lazy"
	/>
	<div class="page-container py-16 sm:py-24">
		<div class="grid gap-6 lg:grid-cols-2 lg:gap-16">
			<SectionHeading title="About Travis Drilling" />
			<p class="text-lg leading-relaxed text-slate-700">
				Travis Drilling is a locally owned and operated water well business based in Onoway,
				Alberta. We drill new wells and look after existing ones for farms and homes across the
				area.
			</p>
		</div>
	</div>
</section>

<!-- Contact: mirrors the hero -->
<section id="contact" class="bg-ink relative">
	<div class="page-container lg:grid lg:min-h-[34rem] lg:grid-cols-2">
		<div class="flex flex-col justify-center py-16 sm:py-24 lg:pr-14">
			<SectionHeading title="Get an estimate" surface="dark">
				Need a well drilled, a pump repaired, or your water tested? Give us a call.
			</SectionHeading>

			<div class="mt-10 flex flex-col items-start gap-5">
				<CallButton class="w-full sm:w-auto" />
				<p class="flex flex-wrap items-center gap-x-2 text-slate-300">
					<span>Or email</span>
					<CopyEmailButton {email} tone="dark" textClass="font-bold" />
				</p>
			</div>
		</div>
	</div>

	<div class="relative aspect-[4/3] lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-1/2">
		<img
			src="/img/sunset_800.webp"
			srcset="/img/sunset_800.webp 800w, /img/sunset_1600.webp 1600w"
			sizes="(min-width: 64rem) 50vw, 100vw"
			alt="The Travis Drilling rig and trucks at a snowy site at sunset"
			width="800"
			height="745"
			class="absolute inset-0 h-full w-full object-cover object-[60%_55%]"
			loading="lazy"
		/>
	</div>
</section>

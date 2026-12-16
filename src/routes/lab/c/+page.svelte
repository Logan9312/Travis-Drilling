<script lang="ts">
	import { ArrowDown } from 'lucide-svelte';
	import CallButton from '$lib/CallButton.svelte';
	import CopyEmailButton from '$lib/CopyEmailButton.svelte';
	import SectionHeading from '$lib/SectionHeading.svelte';
	import { email, phone } from '$lib/site';
	import { services, serviceArea } from '../content';
</script>

<svelte:head>
	<title>Design C: Album | Travis Drilling LTD.</title>
</svelte:head>

<!-- Hero: the name in the dawn sky, the trucks left clear, the call button on the snow -->
<section
	class="bg-ink relative flex min-h-[82svh] flex-col justify-between overflow-hidden lg:min-h-[86svh]"
>
	<picture class="absolute inset-0">
		<source media="(min-width: 48rem)" srcset="/img/frost_hero.webp" />
		<img
			src="/img/frost_hero_portrait.webp"
			alt=""
			width="800"
			height="1200"
			fetchpriority="high"
			class="h-full w-full object-cover object-left md:object-[center_45%]"
		/>
	</picture>
	<div
		class="from-ink/80 via-ink/40 absolute inset-x-0 top-0 h-[62%] bg-gradient-to-b to-transparent"
		aria-hidden="true"
	></div>
	<div
		class="from-ink/85 via-ink/45 absolute inset-x-0 bottom-0 h-[36%] bg-gradient-to-t to-transparent"
		aria-hidden="true"
	></div>

	<div class="page-container relative z-10 pt-24 lg:pt-32">
		<h1
			class="font-display text-5xl font-extrabold tracking-tight text-white [text-shadow:0_1px_2px_rgb(11_17_23_/_0.6),0_4px_18px_rgb(11_17_23_/_0.4)] sm:text-6xl lg:text-7xl"
		>
			Travis Drilling <span class="text-brand">LTD.</span>
		</h1>

		<p
			class="mt-5 max-w-[17rem] text-lg leading-relaxed text-white [text-shadow:0_1px_8px_rgb(11_17_23_/_0.6)] sm:max-w-xl sm:text-xl"
		>
			Water well drilling and service for farms and homes around Onoway, Alberta.
		</p>
	</div>

	<div class="page-container relative z-10 flex flex-col gap-3 pt-44 pb-8 sm:flex-row lg:pb-12">
		<CallButton />
		<a
			href="#services"
			class="focus-visible:ring-offset-ink inline-flex min-h-14 items-center justify-center gap-2 rounded-md px-3 text-lg font-bold text-white underline decoration-white/50 underline-offset-[6px] [text-shadow:0_1px_6px_rgb(11_17_23_/_0.7)] hover:decoration-white focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:outline-none"
		>
			Our services
			<ArrowDown class="h-5 w-5" aria-hidden="true" />
		</a>
	</div>
</section>

<!-- Services -->
<section id="services" class="scroll-mt-20 bg-white pt-14 pb-20 sm:pt-16 sm:pb-28 lg:scroll-mt-24">
	<div class="page-container">
		<SectionHeading title="What we do">
			Drilling, servicing, and maintaining water wells for agricultural and residential properties.
		</SectionHeading>

		<ul class="mt-12 grid gap-x-12 border-t border-slate-200 sm:grid-cols-2 lg:grid-cols-3">
			{#each services as service (service.title)}
				<li class="flex gap-5 border-b border-slate-200 py-7">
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
</section>

<!-- Service area -->
<section id="area" class="scroll-mt-20 bg-slate-50 py-20 sm:py-28 lg:scroll-mt-24">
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

<!-- About: the facts, then the rig, trucks, and crew in four photos -->
<section id="about" class="scroll-mt-20 bg-white py-20 sm:py-28 lg:scroll-mt-24">
	<div class="page-container">
		<div class="grid gap-6 lg:grid-cols-2 lg:gap-16">
			<SectionHeading title="About Travis Drilling" />
			<p class="text-lg leading-relaxed text-slate-700">
				Travis Drilling is a locally owned and operated water well business based in Onoway,
				Alberta. We drill new wells and look after existing ones for farms and homes across the
				area.
			</p>
		</div>

		<div class="mt-12 grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-3">
			<img
				src="/img/hilltop_960.webp"
				srcset="/img/hilltop_960.webp 960w, /img/hilltop_hero.webp 1920w"
				sizes="(min-width: 80rem) 53rem, (min-width: 64rem) 66vw, 100vw"
				alt="The Travis Drilling rig set up on a grass hilltop above a farmyard, seen from the air"
				width="960"
				height="624"
				class="col-span-2 aspect-[3/2] w-full object-cover object-[center_35%] lg:aspect-[2/1]"
				loading="lazy"
			/>
			<div class="relative row-span-2">
				<img
					src="/img/crew_600.webp"
					srcset="/img/crew_600.webp 600w, /img/crew_900.webp 900w"
					sizes="(min-width: 80rem) 26rem, (min-width: 64rem) 33vw, 50vw"
					alt="Three Travis Drilling crew members in coveralls working at the base of the rig's mast"
					width="600"
					height="800"
					class="absolute inset-0 h-full w-full object-cover object-[55%_center]"
					loading="lazy"
				/>
			</div>
			<img
				src="/img/treeline_800.webp"
				alt="The Travis Drilling rig and crew drilling at the edge of a snowy stand of trees"
				width="800"
				height="600"
				class="aspect-[4/3] w-full object-cover"
				loading="lazy"
			/>
			<img
				src="/img/sunset_800.webp"
				alt="The Travis Drilling rig and trucks at a snowy site at sunset"
				width="800"
				height="745"
				class="aspect-[4/3] w-full object-cover object-[60%_60%]"
				loading="lazy"
			/>
		</div>
	</div>
</section>

<!-- Contact -->
<section id="contact" class="bg-ink py-20 sm:py-28">
	<div class="page-container">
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
</section>

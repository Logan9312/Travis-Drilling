<script lang="ts">
	import { ArrowDown } from 'lucide-svelte';
	import CallButton from '$lib/CallButton.svelte';
	import CopyEmailButton from '$lib/CopyEmailButton.svelte';
	import SectionHeading from '$lib/SectionHeading.svelte';
	import { email, phone } from '$lib/site';
	import { services, serviceArea } from '../content';
</script>

<svelte:head>
	<title>Design A: Landscape | Travis Drilling LTD.</title>
</svelte:head>

<!-- Hero: the rig on its hilltop up top, text anchored at the bottom over the grass -->
<section
	class="bg-ink relative flex min-h-[80svh] flex-col justify-end overflow-hidden lg:min-h-[88svh]"
>
	<picture class="absolute inset-0">
		<source media="(min-width: 48rem)" srcset="/img/hilltop_hero.webp" />
		<img
			src="/img/hilltop_hero_portrait.webp"
			alt=""
			width="800"
			height="1200"
			fetchpriority="high"
			class="h-full w-full object-cover object-[20%_30%] md:object-[center_35%]"
		/>
	</picture>
	<!-- Top scrim keeps the nav readable against the sky; bottom scrim carries the text -->
	<div
		class="from-ink/55 absolute inset-x-0 top-0 h-36 bg-gradient-to-b to-transparent"
		aria-hidden="true"
	></div>
	<div
		class="from-ink/95 via-ink/70 absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t to-transparent"
		aria-hidden="true"
	></div>

	<div class="page-container relative z-10 pt-40 pb-10 lg:pb-14">
		<h1
			class="font-display text-5xl font-extrabold tracking-tight text-white [text-shadow:0_1px_2px_rgb(11_17_23_/_0.6),0_4px_18px_rgb(11_17_23_/_0.4)] sm:text-7xl lg:text-8xl"
		>
			Travis Drilling <span class="text-brand">LTD.</span>
		</h1>

		<div class="mt-6 flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
			<p
				class="max-w-xl text-lg leading-relaxed text-white [text-shadow:0_1px_8px_rgb(11_17_23_/_0.6)] sm:text-xl"
			>
				Water well drilling and service for farms and homes around Onoway, Alberta.
			</p>

			<div class="flex shrink-0 flex-col gap-3 sm:flex-row">
				<CallButton />
				<a
					href="#services"
					class="focus-visible:ring-offset-ink inline-flex min-h-14 items-center justify-center gap-2 rounded-md px-3 text-lg font-bold text-white underline decoration-white/50 underline-offset-[6px] [text-shadow:0_1px_6px_rgb(11_17_23_/_0.7)] hover:decoration-white focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:outline-none"
				>
					Our services
					<ArrowDown class="h-5 w-5" aria-hidden="true" />
				</a>
			</div>
		</div>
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

<!-- About: the truck with the company name on it -->
<section id="about" class="scroll-mt-20 bg-white py-20 sm:py-28 lg:scroll-mt-24">
	<div class="page-container">
		<div class="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
			<img
				src="/img/treeline_800.webp"
				srcset="/img/treeline_800.webp 800w, /img/treeline_1600.webp 1600w"
				sizes="(min-width: 64rem) 36rem, 100vw"
				alt="The Travis Drilling rig and crew drilling at the edge of a snowy stand of trees"
				width="800"
				height="600"
				class="order-2 aspect-[4/3] w-full object-cover lg:order-1"
				loading="lazy"
			/>

			<div class="order-1 lg:order-2">
				<SectionHeading title="About Travis Drilling" />
				<p class="mt-6 text-lg leading-relaxed text-slate-700">
					Travis Drilling is a locally owned and operated water well business based in Onoway,
					Alberta. We drill new wells and look after existing ones for farms and homes across the
					area.
				</p>
			</div>
		</div>
	</div>
</section>

<!-- Contact: the heading sits in the dusk sky, the rig and trucks below it -->
<section id="contact" class="bg-ink relative overflow-hidden">
	<img
		src="/img/sunset_800.webp"
		srcset="/img/sunset_800.webp 800w, /img/sunset_1600.webp 1600w"
		sizes="100vw"
		alt=""
		width="800"
		height="745"
		class="absolute inset-0 h-full w-full object-cover object-[62%_45%]"
		loading="lazy"
	/>
	<div
		class="from-ink/85 via-ink/45 to-ink/10 absolute inset-0 bg-gradient-to-b"
		aria-hidden="true"
	></div>

	<div class="page-container relative z-10 pt-16 pb-96 sm:pt-28 sm:pb-80">
		<SectionHeading title="Get an estimate" surface="dark">
			<span class="block max-w-[17rem] text-white sm:max-w-none">
				Need a well drilled, a pump repaired, or your water tested? Give us a call.
			</span>
		</SectionHeading>

		<div class="mt-10 flex flex-col items-start gap-5">
			<CallButton class="w-full sm:w-auto" />
			<p class="flex flex-wrap items-center gap-x-2 text-white">
				<span>Or email</span>
				<CopyEmailButton {email} tone="dark" textClass="font-bold" />
			</p>
		</div>
	</div>
</section>

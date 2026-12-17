<script lang="ts">
	import { ArrowDown } from 'lucide-svelte';
	import CallButton from '$lib/CallButton.svelte';
	import CopyEmailButton from '$lib/CopyEmailButton.svelte';
	import Motto from '$lib/Motto.svelte';
	import SectionHeading from '$lib/SectionHeading.svelte';
	import { email, phone } from '$lib/site';

	// Where the motto sits: 'top' (its own band under the hero), 'about'
	// (with the About text), or 'footer' (handled in Footer.svelte).
	const mottoPlacement = 'about' as 'top' | 'about' | 'footer';

	const services = [
		{
			title: 'Water Well Drilling',
			description: 'New water wells drilled for agricultural and residential properties.'
		},
		{
			title: 'Servicing & Repair',
			description:
				'Service and repair on existing wells, with a range of replacement parts on hand.'
		},
		{
			title: 'Pump Installation & Repair',
			description: 'Supply, installation, and repair of well pumps.'
		},
		{
			title: 'Water & Well Testing',
			description: 'Testing to check your well water and flow.'
		},
		{
			title: 'Abandonment & Shocking',
			description:
				'Decommissioning of unproductive wells, plus shocking and disinfection to keep a well healthy.'
		},
		{
			title: 'Backhoe & Trenching',
			description: 'Trenching and the installation or repair of underground water lines.'
		}
	];

	// Home base first, then alphabetical so visitors can find their town.
	const serviceArea = [
		'Onoway',
		'Alberta Beach',
		'Barrhead',
		'Cherhill',
		'Darwell',
		'Glenevis',
		'Gunn',
		'Lac Ste. Anne',
		'Mayerthorpe',
		'Morinville',
		'Rochfort Bridge',
		'Sangudo',
		'Spruce Grove',
		'Stony Plain',
		'Westlock'
	];
</script>

<svelte:head>
	<title>Water Well Drilling & Service in Onoway, Alberta | Travis Drilling LTD.</title>
	<meta
		name="description"
		content="Water well drilling, servicing, pump installation, and water testing for Onoway, Alberta Beach, Sangudo, Mayerthorpe, Stony Plain, and nearby areas. Locally owned and operated. Call (780) 974-3184."
	/>
</svelte:head>

<!-- Hero. Phones and tablets: the photo on its own, then the name and the
     call button under it. Desktop: the name sits in the sky above the trucks. -->
<section class="bg-ink relative lg:flex lg:min-h-[78svh] lg:flex-col">
	<picture class="block lg:absolute lg:inset-0">
		<source
			media="(min-width: 64rem)"
			srcset="/img/frost_hero_960.webp 960w, /img/frost_hero.webp 1920w"
			sizes="100vw"
		/>
		<img
			src="/img/frost_900.webp"
			alt=""
			width="900"
			height="675"
			fetchpriority="high"
			class="aspect-[4/3] w-full object-cover sm:aspect-[16/9] sm:object-[50%_70%] lg:aspect-auto lg:h-full lg:object-top"
		/>
	</picture>
	<!-- Darkens the sky behind the header and the name; the trucks stay clear -->
	<div
		class="from-ink/70 absolute inset-x-0 top-0 h-28 bg-gradient-to-b to-transparent lg:via-ink/40 lg:h-[62%]"
		aria-hidden="true"
	></div>

	<div class="page-container relative z-10 pt-8 pb-12 sm:pt-10 sm:pb-14 lg:pt-32 lg:pb-16">
		<h1
			class="font-display text-5xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl lg:[text-shadow:0_1px_2px_rgb(11_17_23_/_0.6),0_4px_18px_rgb(11_17_23_/_0.4)] xl:text-[5.25rem]"
		>
			Travis Drilling <span class="text-brand">LTD.</span>
		</h1>

		<p
			class="mt-5 max-w-xl text-lg leading-relaxed text-white sm:text-xl lg:max-w-none lg:[text-shadow:0_1px_8px_rgb(11_17_23_/_0.6)]"
		>
			Water well drilling and service for farms and homes around Onoway, Alberta.
		</p>

		<div class="mt-8 flex flex-col gap-3 sm:flex-row">
			<CallButton />
			<a
				href="#services"
				class="focus-visible:ring-offset-ink inline-flex min-h-14 items-center justify-center gap-2 rounded-md px-3 text-lg font-bold text-white underline decoration-white/50 underline-offset-[6px] hover:decoration-white focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:outline-none lg:[text-shadow:0_1px_6px_rgb(11_17_23_/_0.7)]"
			>
				Our services
				<ArrowDown class="h-5 w-5" aria-hidden="true" />
			</a>
		</div>
	</div>
</section>

{#if mottoPlacement === 'top'}
	<!-- Motto: straight under the photo, like the lettering on a tailgate -->
	<section class="bg-ink border-t border-white/10 py-12 sm:py-16">
		<div class="page-container">
			<Motto surface="dark" class="text-[11.5vw] sm:text-7xl lg:text-8xl" />
		</div>
	</section>
{/if}

<!-- Services: what we do -->
<section id="services" class="scroll-mt-20 bg-white pt-14 pb-20 sm:pt-16 sm:pb-28 lg:scroll-mt-24">
	<div class="page-container">
		<div
			class="grid gap-12 lg:grid-cols-[minmax(0,1fr)_21rem] lg:gap-14 xl:grid-cols-[minmax(0,1fr)_25rem]"
		>
			<div>
				<SectionHeading title="What we do">
					Drilling, servicing, and maintaining water wells for agricultural and residential
					properties.
				</SectionHeading>

				<ul class="border-ink mt-10 grid gap-x-10 border-t-2 sm:grid-cols-2">
					{#each services as service (service.title)}
						<li class="border-b border-slate-300 py-6">
							<h3 class="font-display text-ink text-xl font-bold">{service.title}</h3>
							<p class="mt-1.5 leading-relaxed text-slate-600">{service.description}</p>
						</li>
					{/each}
				</ul>
			</div>

			<img
				src="/img/crew_600.webp"
				srcset="/img/crew_600.webp 600w, /img/crew_900.webp 900w"
				sizes="(min-width: 80rem) 25rem, (min-width: 64rem) 21rem, 100vw"
				alt="Three of the Travis Drilling crew working at the rig"
				width="600"
				height="800"
				class="aspect-[4/3] w-full object-cover object-[50%_62%] lg:aspect-auto lg:h-full"
				loading="lazy"
			/>
		</div>
	</div>
</section>

<!-- Service area: where we work -->
<section id="area" class="scroll-mt-20 bg-slate-100 lg:scroll-mt-24">
	<div class="grid lg:grid-cols-2">
		<img
			src="/img/hilltop_rig_800.webp"
			srcset="/img/hilltop_rig_800.webp 800w, /img/hilltop_rig.webp 1415w"
			sizes="(min-width: 64rem) 50vw, 100vw"
			alt="The Travis Drilling rig set up on a hilltop, seen from the air"
			width="800"
			height="735"
			class="order-2 aspect-[4/3] w-full object-cover object-[50%_25%] lg:order-1 lg:aspect-auto lg:h-full"
			loading="lazy"
		/>

		<div
			class="order-1 px-5 py-16 sm:px-6 sm:py-20 lg:order-2 lg:max-w-2xl lg:px-12 lg:py-24 xl:px-16"
		>
			<SectionHeading title="Service area">
				Based in Onoway. We work in these communities and nearby areas:
			</SectionHeading>

			<ul
				class="text-ink mt-10 columns-2 gap-x-10 text-lg font-semibold sm:columns-3 lg:columns-2 2xl:columns-3"
				aria-label="Towns served"
			>
				{#each serviceArea as town (town)}
					<li class="flex break-inside-avoid items-center gap-3 py-1.5">
						<span class="bg-brand h-1 w-3 shrink-0" aria-hidden="true"></span>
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
	</div>
</section>

<!-- About: who we are -->
<section id="about" class="scroll-mt-20 bg-white py-20 sm:py-28 lg:scroll-mt-24">
	<div class="page-container">
		<div class="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
			<div>
				<SectionHeading title="About Travis Drilling" />
				<p class="mt-6 text-lg leading-relaxed text-slate-700">
					Travis Drilling is a locally owned and operated water well business based in Onoway,
					Alberta. We drill new wells and look after existing ones for farms and homes across the
					area.
				</p>
				{#if mottoPlacement === 'about'}
					<Motto class="mt-12 text-[11.5vw] sm:text-6xl xl:text-7xl" />
				{/if}
			</div>

			<img
				src="/img/treeline_800.webp"
				srcset="/img/treeline_800.webp 800w, /img/treeline_1600.webp 1600w"
				sizes="(min-width: 64rem) 50vw, 100vw"
				alt="The Travis Drilling rig and trailer working beside a stand of poplars in winter"
				width="800"
				height="600"
				class="aspect-[4/3] w-full object-cover"
				loading="lazy"
			/>
		</div>
	</div>
</section>

<!-- Contact: the call -->
<section id="contact" class="bg-ink">
	<div class="grid lg:grid-cols-2">
		<div class="px-5 py-20 sm:px-6 sm:py-24 lg:pr-12 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))]">
			<div>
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

		<img
			src="/img/sunset_800.webp"
			srcset="/img/sunset_800.webp 800w, /img/sunset_1600.webp 1600w"
			sizes="(min-width: 64rem) 50vw, 100vw"
			alt="The drilling rig at a job site at sunset"
			width="800"
			height="745"
			class="aspect-[4/3] w-full object-cover object-[50%_60%] lg:aspect-auto lg:h-full lg:max-h-[34rem]"
			loading="lazy"
		/>
	</div>
</section>

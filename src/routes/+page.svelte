<script lang="ts">
	import { ArrowDown } from 'lucide-svelte';
	import CallButton from '$lib/CallButton.svelte';
	import CopyEmailButton from '$lib/CopyEmailButton.svelte';
	import SectionHeading from '$lib/SectionHeading.svelte';
	import { email, phone } from '$lib/site';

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

<!-- Hero: a job-site photo with the company's sign set into the bottom of it -->
<section>
	<img
		src="/img/frost_hero_960.webp"
		srcset="/img/frost_hero_960.webp 960w, /img/frost_hero.webp 1920w"
		sizes="100vw"
		alt="Travis Drilling's rig and trucks on a frosted field at sunrise"
		width="960"
		height="576"
		fetchpriority="high"
		class="block aspect-[4/3] w-full object-cover object-[75%_50%] sm:aspect-auto sm:h-[58svh] sm:object-[50%_32%] lg:h-[68svh]"
	/>

	<div class="page-container relative -mt-8 pb-16 sm:-mt-[11svh] sm:pb-20">
		<div class="sign mx-auto max-w-4xl px-6 py-9 text-center sm:px-12 sm:py-8">
			<h1 class="font-display text-ink text-4xl font-extrabold sm:text-5xl lg:text-6xl">
				Travis Drilling LTD.
			</h1>
			<div class="bg-brand mx-auto mt-5 h-1.5 w-20" aria-hidden="true"></div>
			<p class="mx-auto mt-5 max-w-3xl text-lg leading-relaxed text-stone-700 sm:text-xl">
				Water well drilling and service for farms and homes around Onoway, Alberta.
			</p>
			<div class="mt-7 flex flex-col items-center justify-center gap-x-7 gap-y-2 sm:flex-row">
				<CallButton surface="light" class="w-full sm:w-auto" />
				<a
					href="#services"
					class="text-ink decoration-brand focus-visible:ring-ink inline-flex min-h-12 items-center justify-center gap-2 rounded-md px-2 text-lg font-bold underline decoration-[3px] underline-offset-[6px] focus-visible:ring-2 focus-visible:outline-none"
				>
					Our services
					<ArrowDown class="h-5 w-5" aria-hidden="true" />
				</a>
			</div>
		</div>
	</div>
</section>

<!-- Services: what we do -->
<section id="services" class="scroll-mt-24 pb-20 sm:pb-28 lg:scroll-mt-28">
	<div
		class="page-container grid items-start gap-x-14 gap-y-12 lg:grid-cols-[minmax(0,1fr)_22rem] xl:grid-cols-[minmax(0,1fr)_26rem]"
	>
		<div>
			<SectionHeading title="What we do">
				Drilling, servicing, and maintaining water wells for agricultural and residential
				properties.
			</SectionHeading>

			<ul class="border-wheat/70 mt-10 grid gap-x-10 border-t-2 sm:grid-cols-2">
				{#each services as service (service.title)}
					<li class="border-wheat/70 flex gap-4 border-b border-dashed py-6">
						<svg
							viewBox="0 0 16 20"
							class="text-brand mt-1.5 h-5 w-4 shrink-0"
							fill="currentColor"
							aria-hidden="true"
						>
							<path d="M8 0S0 9 0 12.500a8 8 0 0 0 16 0C16 9 8 0 8 0z" />
						</svg>
						<div>
							<h3 class="font-display text-ink text-xl font-bold">{service.title}</h3>
							<p class="mt-1.5 leading-relaxed text-stone-700">{service.description}</p>
						</div>
					</li>
				{/each}
			</ul>
		</div>

		<div class="print">
			<img
				src="/img/crew_600.webp"
				srcset="/img/crew_600.webp 600w, /img/crew_900.webp 900w"
				sizes="(min-width: 64rem) 26rem, 92vw"
				alt="Three Travis Drilling crew members in blue coveralls working at the base of the drill mast"
				width="600"
				height="800"
				loading="lazy"
				class="aspect-[3/4] w-full object-cover"
			/>
		</div>
	</div>
</section>

<!-- Service area: where we work -->
<section
	id="area"
	class="bg-straw border-wheat/50 scroll-mt-20 border-y py-20 sm:py-28 lg:scroll-mt-24"
>
	<div class="page-container grid items-center gap-x-14 gap-y-12 lg:grid-cols-2">
		<div class="lg:order-2">
			<SectionHeading title="Service area">
				Based in Onoway. We work in these communities and nearby areas:
			</SectionHeading>

			<ul
				class="text-ink mt-8 columns-2 gap-x-8 text-lg font-bold sm:columns-3 lg:columns-2 xl:columns-3"
				aria-label="Towns served"
			>
				{#each serviceArea as town (town)}
					<li class="flex break-inside-avoid items-center gap-2.5 py-1.5">
						<span class="bg-wheat h-2 w-2 shrink-0 rotate-45" aria-hidden="true"></span>
						{town}
					</li>
				{/each}
			</ul>
			<p class="mt-8 text-lg text-stone-800">
				Outside these towns? We cover the surrounding area too.
				<a
					href={phone.href}
					class="text-ink decoration-brand hover:decoration-ink font-bold whitespace-nowrap underline decoration-[3px] underline-offset-4"
					>Call {phone.display}</a
				> to check.
			</p>
		</div>

		<div class="print lg:order-1">
			<img
				src="/img/hilltop_rig_800.webp"
				srcset="/img/hilltop_rig_800.webp 800w, /img/hilltop_rig.webp 1415w"
				sizes="(min-width: 64rem) 36rem, 92vw"
				alt="The Travis Drilling rig set up on a grassy hilltop, seen from the air late in the day"
				width="800"
				height="735"
				loading="lazy"
				class="aspect-[4/3] w-full object-cover object-[50%_18%]"
			/>
		</div>
	</div>
</section>

<!-- About: who we are -->
<section id="about" class="scroll-mt-20 py-20 sm:py-28 lg:scroll-mt-24">
	<div class="page-container grid items-center gap-x-14 gap-y-12 lg:grid-cols-2">
		<div>
			<SectionHeading title="About Travis Drilling" />
			<p class="mt-6 max-w-xl text-lg leading-relaxed text-stone-700 sm:text-xl sm:leading-relaxed">
				Travis Drilling is a locally owned and operated water well business based in Onoway,
				Alberta. We drill new wells and look after existing ones for farms and homes across the
				area.
			</p>
		</div>

		<div class="print">
			<img
				src="/img/treeline_800.webp"
				srcset="/img/treeline_800.webp 800w, /img/treeline_1600.webp 1600w"
				sizes="(min-width: 64rem) 36rem, 92vw"
				alt="The Travis Drilling rig and trucks set up beside a stand of poplar in the snow, with the crew working at the mast"
				width="800"
				height="600"
				loading="lazy"
				class="aspect-[4/3] w-full object-cover"
			/>
		</div>
	</div>
</section>

<!-- Contact: the call, on the sign again -->
<section id="contact" class="bg-straw border-wheat/50 border-t py-20 sm:py-28">
	<div class="page-container grid items-center gap-x-14 gap-y-12 lg:grid-cols-2">
		<div class="sign px-6 py-9 sm:px-10 sm:py-11">
			<SectionHeading title="Get an estimate">
				Need a well drilled, a pump repaired, or your water tested? Give us a call.
			</SectionHeading>

			<div class="mt-8 flex flex-col items-start gap-5">
				<CallButton surface="light" class="w-full sm:w-auto" />
				<p class="flex flex-wrap items-center gap-x-2 text-stone-700">
					<span>Or email</span>
					<CopyEmailButton {email} textClass="font-bold" />
				</p>
			</div>
		</div>

		<div class="print">
			<img
				src="/img/sunset_800.webp"
				srcset="/img/sunset_800.webp 800w, /img/sunset_1600.webp 1600w"
				sizes="(min-width: 64rem) 36rem, 92vw"
				alt="Travis Drilling's trucks and drill mast on a snowy field as the sun sets behind them"
				width="800"
				height="745"
				loading="lazy"
				class="aspect-[4/3] w-full object-cover object-[50%_60%]"
			/>
		</div>
	</div>
</section>

<script lang="ts">
	import { ArrowDown } from 'lucide-svelte';
	import CallButton from '$lib/CallButton.svelte';
	import CopyEmailButton from '$lib/CopyEmailButton.svelte';
	import MottoBand from '$lib/MottoBand.svelte';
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
	<!-- Below desktop the snow at the foot of the photo fades into the name panel -->
	<div
		class="to-ink absolute inset-x-0 top-[calc(75vw-5rem)] h-20 bg-gradient-to-b from-transparent sm:top-[calc(56.25vw-7rem)] sm:h-28 lg:hidden"
		aria-hidden="true"
	></div>
	<!-- Darkens the sky behind the header and the name; the trucks stay clear -->
	<div
		class="from-ink/70 absolute inset-x-0 top-0 h-28 bg-gradient-to-b to-transparent lg:via-ink/40 lg:h-[62%]"
		aria-hidden="true"
	></div>

	<div
		class="page-container relative z-10 -mt-7 pb-12 sm:-mt-10 sm:pb-14 lg:mt-0 lg:pt-32 lg:pb-16"
	>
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

<!-- The motto runs the page: each of its three lines opens one section,
     in the owner's order. Eat Beef: who we are. -->
<section
	id="about"
	class="scroll-mt-20 bg-white lg:scroll-mt-24 lg:border-t-[10px] lg:border-white"
>
	<MottoBand
		line="Eat Beef"
		photo="beef"
		alt="Three of the Travis Drilling crew working at the rig under a clear sky"
		tall={[11, 9, 17]}
		wide={[24.5, 4, 9]}
	/>
	<div class="page-container py-16 sm:py-24">
		<div class="grid gap-8 lg:grid-cols-[20rem_minmax(0,1fr)] lg:gap-16">
			<SectionHeading title="About Travis Drilling" />
			<p class="text-ink max-w-3xl text-2xl leading-snug sm:text-3xl sm:leading-snug">
				Travis Drilling is a locally owned and operated water well business based in Onoway,
				Alberta. We drill new wells and look after existing ones for farms and homes across the
				area.
			</p>
		</div>
	</div>
</section>

<!-- Burn Diesel: where we drive to -->
<section id="area" class="scroll-mt-20 bg-white lg:scroll-mt-24">
	<MottoBand
		line="Burn Diesel"
		photo="diesel"
		alt="The drilling rig and trucks at a job site at sunset, headlights on"
		tall={[6, 4.5]}
		wide={[6, 4]}
	/>
	<div class="page-container py-16 sm:py-24">
		<div class="grid gap-10 lg:grid-cols-[20rem_minmax(0,1fr)] lg:gap-16">
			<SectionHeading title="Service area">
				Based in Onoway. We work in these communities and nearby areas:
			</SectionHeading>

			<div>
				<ul
					class="text-ink font-display columns-2 gap-x-8 text-xl font-bold sm:columns-3 sm:text-2xl"
					aria-label="Towns served"
				>
					{#each serviceArea as town (town)}
						<li class="flex break-inside-avoid items-baseline gap-3 py-1.5">
							<span class="bg-brand h-1 w-3 shrink-0 -translate-y-1.5" aria-hidden="true"></span>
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
	</div>
</section>

<!-- Drill: what we do -->
<section id="services" class="scroll-mt-20 bg-white lg:scroll-mt-24">
	<MottoBand
		line="Drill"
		photo="drill"
		alt="The Travis Drilling rig at work beside a stand of poplars in winter, seen from the air"
		tall={[25.8, 9]}
		wide={[26.1, 0.5]}
	/>
	<div class="page-container py-16 sm:py-24">
		<div class="grid gap-10 lg:grid-cols-[20rem_minmax(0,1fr)] lg:gap-16">
			<SectionHeading title="What we do">
				Drilling, servicing, and maintaining water wells for agricultural and residential
				properties.
			</SectionHeading>

			<ul class="border-ink grid gap-x-10 border-t-2 sm:grid-cols-2">
				{#each services as service (service.title)}
					<li class="border-b border-slate-300 py-6">
						<h3 class="font-display text-ink text-[1.375rem] font-extrabold sm:text-2xl">
							{service.title}
						</h3>
						<p class="mt-1.5 text-lg leading-relaxed text-slate-600">{service.description}</p>
					</li>
				{/each}
			</ul>
		</div>
	</div>
</section>

<!-- Contact: the number, as big as it would be on a truck door -->
<section id="contact" class="bg-ink py-20 sm:py-28">
	<div class="page-container">
		<SectionHeading title="Get an estimate" surface="dark">
			Need a well drilled, a pump repaired, or your water tested? Give us a call.
		</SectionHeading>

		<a
			href={phone.href}
			class="font-poster text-brand focus-visible:ring-offset-ink mt-8 inline-block rounded-md text-[20.5vw] leading-none whitespace-nowrap hover:text-white focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:outline-none sm:text-[9rem] lg:text-[12rem]"
		>
			<span class="sr-only">Call </span>{phone.display}
		</a>
		<p class="mt-6 flex flex-wrap items-center gap-x-2 text-slate-300">
			<span>Or email</span>
			<CopyEmailButton {email} tone="dark" textClass="font-bold" />
		</p>
	</div>
</section>

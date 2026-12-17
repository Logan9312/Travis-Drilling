<script lang="ts">
	// Design A, "Sale bill": the page as a plain printed ad. Black on white,
	// ruled, every big line of lettering set to the full width of the column.
	import CopyEmailButton from '$lib/CopyEmailButton.svelte';
	import Fit from '$lib/Fit.svelte';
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

	const mottoRatios = [2.47, 3.5, 1.52];
</script>

<svelte:head>
	<title>Design A: Sale bill | Travis Drilling LTD.</title>
	<meta name="robots" content="noindex" />
</svelte:head>

{#snippet heading(text: string)}
	<div class="flex items-center gap-4">
		<span class="bg-ink h-px flex-1" aria-hidden="true"></span>
		<h2 class="font-poster text-ink text-5xl tracking-wide uppercase sm:text-6xl">{text}</h2>
		<span class="bg-ink h-px flex-1" aria-hidden="true"></span>
	</div>
{/snippet}

<div class="text-ink bg-white">
	<div class="mx-auto max-w-3xl px-5 pt-6 pb-20 sm:px-8 sm:pt-12 sm:pb-28">
		<header class="border-ink border-t-[6px] border-b-[6px] py-1.5">
			<div class="border-ink border-t border-b px-1 pt-5 pb-3 sm:pt-7 sm:pb-5">
				<Fit tag="h1" text="Travis Drilling LTD." ratio={5.81} class="font-poster" />
			</div>
		</header>

		<p class="mt-6 text-center text-xl leading-snug text-balance sm:text-2xl">{lead}</p>

		<a href={phone.href} class="text-brand-deep hover:text-ink mt-5 block">
			<span class="sr-only">Call </span>
			<Fit text={phone.display} ratio={4.18} class="font-poster" />
		</a>

		<img
			src="/img/frost_900.webp"
			srcset="/img/frost_900.webp 900w, /img/frost_hero.webp 1920w"
			sizes="(min-width: 48rem) 44rem, 100vw"
			alt="The Travis Drilling rig and trucks on a frosty morning at sunrise"
			width="900"
			height="675"
			class="mt-6 aspect-[4/3] w-full object-cover sm:aspect-[16/9]"
			fetchpriority="high"
		/>

		<!-- The motto as one block, each line the full width of the column -->
		<div class="border-ink mt-10 border-y-[6px] py-6 sm:mx-auto sm:mt-14 sm:max-w-md">
			{#each motto as line, i (line)}
				<Fit text={line} ratio={mottoRatios[i]} class="font-poster" />
			{/each}
		</div>

		<section id="services" class="mt-14 scroll-mt-24 sm:mt-20">
			{@render heading('What we do')}
			<p class="mx-auto mt-5 max-w-xl text-center text-lg text-slate-700">{servicesLead}</p>
			<ul class="border-ink mt-8 grid gap-x-10 border-t-2 sm:grid-cols-2">
				{#each services as service (service.title)}
					<li class="border-b border-slate-300 py-5">
						<h3 class="font-display text-xl font-extrabold">{service.title}</h3>
						<p class="mt-1 text-lg leading-relaxed text-slate-700">{service.description}</p>
					</li>
				{/each}
			</ul>
		</section>

		<section id="area" class="mt-14 scroll-mt-24 sm:mt-20">
			{@render heading('Service area')}
			<p class="mx-auto mt-5 max-w-xl text-center text-lg text-slate-700">{areaLead}</p>
			<ul
				class="font-display mt-6 flex flex-wrap justify-center gap-x-4 gap-y-2 text-xl font-extrabold sm:text-2xl"
				aria-label="Towns served"
			>
				{#each serviceArea as town, i (town)}
					<li class="flex items-center gap-4 whitespace-nowrap">
						{#if i > 0}<span class="bg-brand h-2 w-2" aria-hidden="true"></span>{/if}
						{town}
					</li>
				{/each}
			</ul>
			<p class="mx-auto mt-6 max-w-xl text-center text-lg text-slate-700">
				{areaOutside}
				<a
					href={phone.href}
					class="text-brand-deep hover:text-ink font-bold whitespace-nowrap underline underline-offset-4"
					>Call {phone.display}</a
				> to check.
			</p>
		</section>

		<section id="about" class="mt-14 scroll-mt-24 sm:mt-20">
			{@render heading('About')}
			<h3 class="sr-only">About Travis Drilling</h3>
			<p class="mx-auto mt-5 max-w-2xl text-center text-xl leading-relaxed">{about}</p>
			<img
				src="/img/band_drill_wide.webp"
				alt="The Travis Drilling rig at work beside a stand of poplars in winter, seen from the air"
				width="1600"
				height="900"
				class="mt-8 w-full"
				loading="lazy"
			/>
		</section>

		<section id="contact" class="mt-14 sm:mt-20">
			{@render heading('Get an estimate')}
			<p class="mx-auto mt-5 max-w-xl text-center text-lg text-slate-700">{estimateLead}</p>
			<div class="border-ink mt-6 border-y-[6px] py-5">
				<a href={phone.href} class="text-brand-deep hover:text-ink block">
					<span class="sr-only">Call </span>
					<Fit text={phone.display} ratio={4.18} class="font-poster" />
				</a>
			</div>
			<p class="mt-5 flex flex-wrap items-center justify-center gap-x-2 text-slate-700">
				<span>Or email</span>
				<CopyEmailButton {email} textClass="font-bold" />
			</p>
		</section>
	</div>
</div>

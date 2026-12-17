<script lang="ts">
	// Design B, "Ground": the page is a cut through the ground under the rig.
	// The photo is the surface; below it the well casing runs straight down
	// from the mast through soil, clay, gravel and rock to water, where the
	// phone number is. Each layer holds one part of the page.
	import CallButton from '$lib/CallButton.svelte';
	import CopyEmailButton from '$lib/CopyEmailButton.svelte';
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
</script>

<svelte:head>
	<title>Design B: Ground | Travis Drilling LTD.</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<!-- The uneven top edge of a layer, drawn in that layer's colour. -->
{#snippet edge(d: string)}
	<svg class="edge" viewBox="0 0 1200 14" preserveAspectRatio="none" aria-hidden="true">
		<path {d} fill="currentColor" />
	</svg>
{/snippet}

<div class="cut">
	<div class="bg-ink relative">
		<picture>
			<source media="(min-width: 40rem)" srcset="/img/ground_wide.webp" />
			<img
				src="/img/ground_tall.webp"
				alt="The Travis Drilling rig and trucks on a frosty morning at sunrise"
				width="900"
				height="675"
				class="aspect-[4/3] w-full object-cover sm:aspect-[2000/860]"
				fetchpriority="high"
			/>
		</picture>
		<div
			class="from-ink/60 pointer-events-none absolute inset-x-0 top-0 h-2/3 bg-gradient-to-b to-transparent"
			aria-hidden="true"
		></div>
		<div class="absolute inset-x-0 top-0 px-5 pt-6 sm:px-8 sm:pt-10 lg:pt-14">
			<div class="mx-auto max-w-7xl">
				<h1
					class="font-display max-w-[70%] text-[2.6rem] leading-[0.95] font-extrabold text-white sm:max-w-none sm:text-6xl lg:text-7xl"
				>
					Travis Drilling LTD.
				</h1>
			</div>
		</div>
	</div>

	<div class="strata relative">
		<span class="casing" aria-hidden="true"></span>

		<section class="layer soil">
			<div class="col">
				<p class="text-xl leading-snug font-bold text-white sm:text-2xl">{lead}</p>
				<CallButton class="mt-5" />
			</div>
		</section>

		<section id="services" class="layer clay scroll-mt-24">
			{@render edge('M0 14V7C90 2 180 11 300 7S480 3 600 8S800 12 930 6S1120 4 1200 8V14Z')}
			<div class="col">
				<h2 class="font-display text-3xl font-extrabold sm:text-4xl">What we do</h2>
				<p class="mt-2 text-lg leading-snug">{servicesLead}</p>
				<ul class="mt-6 grid gap-x-10 gap-y-5 lg:grid-cols-2">
					{#each services as service (service.title)}
						<li>
							<h3 class="font-display text-xl leading-tight font-extrabold">{service.title}</h3>
							<p class="mt-1 leading-snug">{service.description}</p>
						</li>
					{/each}
				</ul>
			</div>
		</section>

		<section id="area" class="layer gravel scroll-mt-24">
			{@render edge('M0 14V6C120 11 220 3 340 7S560 12 680 6S880 2 1010 8S1150 9 1200 5V14Z')}
			<div class="col">
				<h2 class="font-display text-3xl font-extrabold sm:text-4xl">Service area</h2>
				<p class="mt-2 text-lg leading-snug">{areaLead}</p>
				<ul
					class="font-display mt-5 columns-2 gap-x-6 text-lg leading-[1.7] font-bold sm:columns-3"
				>
					{#each serviceArea as town (town)}
						<li>{town}</li>
					{/each}
				</ul>
				<p class="mt-5 text-lg leading-snug">{areaOutside}</p>
			</div>
		</section>

		<section id="about" class="layer rock scroll-mt-24">
			{@render edge('M0 14V8C100 4 210 10 320 5S520 9 640 7S860 3 960 9S1130 6 1200 9V14Z')}
			<div class="col">
				<h2 class="font-display text-3xl font-extrabold sm:text-4xl">About Travis Drilling</h2>
				<p class="mt-3 text-xl leading-relaxed">{about}</p>
				<p class="font-poster text-brand mt-7 text-[3.25rem] leading-[0.92] uppercase sm:text-7xl">
					{#each motto as line (line)}
						<span class="block">{line}</span>
					{/each}
				</p>
			</div>
		</section>

		<section id="contact" class="layer water scroll-mt-24">
			{@render edge(
				'M0 14V7C75 3 150 3 225 7S375 11 450 7S600 3 675 7S825 11 900 7S1050 3 1125 7L1200 7V14Z'
			)}
			<span class="screen" aria-hidden="true"></span>
			<div class="col">
				<h2 class="font-display text-3xl font-extrabold sm:text-4xl">Get an estimate</h2>
				<p class="mt-2 text-xl leading-snug">{estimateLead}</p>
				<a href={phone.href} class="font-poster mt-4 block text-[17.5vw] leading-none sm:text-9xl">
					<span class="sr-only">Call </span>{phone.display}
				</a>
				<p class="mt-5 font-bold">Or email</p>
				<CopyEmailButton {email} textClass="text-lg font-bold !text-ink" />
			</div>
		</section>
	</div>
</div>

<style>
	/* Where the mast stands in the photo, as a share of the page width. The
	   photo is never cropped sideways, so this holds at every screen size. */
	.cut {
		--pipe: 86.5%;
	}
	@media (min-width: 40rem) {
		.cut {
			--pipe: 57%;
		}
	}

	.casing {
		position: absolute;
		top: 0;
		bottom: 0;
		left: var(--pipe);
		z-index: 2;
		width: 12px;
		margin-left: -6px;
		border-inline: 2.5px solid var(--color-ink);
		background: #cfd6dc;
	}

	.layer {
		position: relative;
		padding-block: 2.5rem 3rem;
	}
	.layer.soil {
		padding-block: 1.75rem 2.5rem;
	}

	/* Text keeps to the left of the casing. */
	.col {
		padding-left: 1.25rem;
		padding-right: calc(100% - var(--pipe) + 1.5rem);
	}
	@media (min-width: 40rem) {
		.layer {
			padding-block: 3.5rem 4.5rem;
		}
		.col {
			padding-left: max(1.5rem, calc((100vw - 80rem) / 2 + 2rem));
			padding-right: calc(100% - var(--pipe) + 3.5rem);
		}
	}

	.edge {
		position: absolute;
		bottom: calc(100% - 1px);
		left: 0;
		width: 100%;
		height: 14px;
	}

	.soil {
		background-color: #2c1f15;
	}
	.clay {
		background-color: #c18a55;
		background-image: repeating-linear-gradient(
			172deg,
			rgb(11 17 23 / 0.09) 0 2px,
			transparent 2px 26px
		);
		color: var(--color-ink);
	}
	.clay .edge {
		color: #c18a55;
	}
	.gravel {
		background-color: #e3dac8;
		background-image:
			radial-gradient(rgb(11 17 23 / 0.2) 2.5px, transparent 3px),
			radial-gradient(rgb(11 17 23 / 0.14) 1.5px, transparent 2px);
		background-position:
			0 0,
			11px 13px;
		background-size:
			26px 24px,
			19px 21px;
		color: var(--color-ink);
	}
	.gravel .edge {
		color: #e3dac8;
	}
	.rock {
		background-color: #37414a;
		background-image:
			repeating-linear-gradient(0deg, rgb(255 255 255 / 0.07) 0 1.5px, transparent 1.5px 34px),
			repeating-linear-gradient(90deg, rgb(255 255 255 / 0.05) 0 1.5px, transparent 1.5px 120px);
		color: #fff;
	}
	.rock .edge {
		color: #37414a;
	}
	.water {
		background-color: var(--color-brand);
		color: var(--color-ink);
	}
	.water .edge {
		color: var(--color-brand);
	}

	/* The casing ends in a slotted well screen sitting in the water. */
	.water {
		z-index: 3;
	}
	.screen {
		position: absolute;
		top: -14px;
		left: var(--pipe);
		width: 12px;
		height: 9.5rem;
		margin-left: -6px;
		border: 2.5px solid var(--color-ink);
		border-top: 0;
		background: repeating-linear-gradient(0deg, var(--color-ink) 0 2.5px, #cfd6dc 2.5px 9px);
	}
</style>

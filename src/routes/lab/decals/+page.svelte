<script lang="ts">
	// Design E, "Decals": the motto's sense of humour runs this one. Every
	// piece of the page is a decal of its own shape, the way a truck door,
	// a toolbox lid or a hard hat ends up covered in them: an oval for the
	// name, a round patch for the motto, labels for the services, tags for
	// the towns and a bumper sticker for the phone number.
	import CallButton from '$lib/CallButton.svelte';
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
	import { email, location, phone } from '$lib/site';
</script>

<svelte:head>
	<title>Design E: Decals | Travis Drilling LTD.</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<div class="bg-ink text-white">
	<div class="page-container">
		<div class="grid items-center gap-x-14 gap-y-9 pt-8 pb-12 lg:grid-cols-2 lg:py-16">
			<div>
				<div class="oval mx-auto max-w-md lg:max-w-none">
					<div class="w-[72%]">
						<h1 class="font-display font-black">
							<span class="sr-only">Travis Drilling LTD.</span>
							<span aria-hidden="true">
								<Fit text="Travis" ratio={4.02} tag="span" class="block tracking-[-0.02em]" />
								<Fit
									text="Drilling LTD."
									ratio={7.7}
									tag="span"
									class="mt-[3%] block tracking-[-0.02em]"
								/>
							</span>
						</h1>
						<p
							class="border-ink mt-[5%] border-t-[3px] pt-[4%] text-center text-sm font-bold tracking-[0.18em] uppercase sm:text-base"
						>
							{location}
						</p>
					</div>
				</div>
				<p class="mx-auto mt-7 max-w-md text-center text-xl leading-snug lg:max-w-lg">{lead}</p>
				<div class="mt-5 text-center">
					<CallButton class="w-full max-w-md sm:w-auto" />
				</div>
			</div>

			<div class="patch mx-auto">
				<div class="w-[58%]">
					<Fit text={motto[0]} ratio={2.47} />
					<Fit text={motto[1]} ratio={3.5} class="text-white" />
					<Fit text={motto[2]} ratio={1.52} />
				</div>
			</div>
		</div>
	</div>

	<img
		src="/img/wall_sun.webp"
		alt="The rig and trucks at sunset"
		width="1400"
		height="963"
		class="aspect-[3/2] w-full object-cover lg:aspect-[21/8] lg:object-[50%_45%]"
		loading="lazy"
	/>

	<div class="page-container">
		<section id="services" class="scroll-mt-24 py-12 lg:py-16">
			<h2 class="font-display text-3xl font-extrabold sm:text-4xl">What we do</h2>
			<p class="mt-2 max-w-2xl text-lg text-slate-200">{servicesLead}</p>
			<ul class="mt-8 grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
				{#each services as service, i (service.title)}
					<li>
						<h3 class="tape font-display" data-tone={i % 2 ? 'blue' : 'white'}>{service.title}</h3>
						<p class="mt-2.5 text-lg leading-snug text-slate-200">{service.description}</p>
					</li>
				{/each}
			</ul>
		</section>

		<section id="area" class="scroll-mt-24 pb-12 lg:pb-16">
			<h2 class="font-display text-3xl font-extrabold sm:text-4xl">Service area</h2>
			<p class="mt-2 max-w-2xl text-lg text-slate-200">{areaLead}</p>
			<ul class="mt-6 flex flex-wrap gap-2.5">
				{#each serviceArea as town, i (town)}
					<li class="tag font-display" data-home={i === 0 ? '' : undefined}>{town}</li>
				{/each}
			</ul>
			<p class="mt-6 text-lg text-slate-200">{areaOutside}</p>
		</section>

		<section id="about" class="scroll-mt-24 pb-12 lg:pb-16">
			<h2 class="font-display text-3xl font-extrabold sm:text-4xl">About Travis Drilling</h2>
			<p class="mt-3 max-w-3xl text-xl leading-relaxed text-slate-100 sm:text-2xl">{about}</p>
		</section>

		<section id="contact" class="scroll-mt-24 pb-14 lg:pb-20">
			<div class="bumper">
				<div class="bg-brand px-4 py-2.5 sm:px-7">
					<h2 class="font-display text-xl font-extrabold sm:text-2xl">Get an estimate</h2>
				</div>
				<div class="px-4 pt-3 pb-4 sm:px-7 sm:pb-6">
					<p class="text-lg leading-snug text-slate-800">{estimateLead}</p>
					<a href={phone.href} class="font-poster mt-1 block">
						<span class="sr-only">Call {phone.display}</span>
						<span aria-hidden="true"
							><Fit text={phone.display} ratio={4.18} tag="span" class="block" /></span
						>
					</a>
				</div>
			</div>
			<p class="mt-7 text-slate-300">Or email</p>
			<CopyEmailButton {email} tone="dark" />
		</section>
	</div>
</div>

<style>
	/* Each decal has the white margin a die-cut sticker has, then its own
	   outline inside that. */
	.oval {
		display: flex;
		align-items: center;
		justify-content: center;
		aspect-ratio: 16 / 10;
		border: 5px solid #fff;
		border-radius: 50%;
		background: #fff;
		box-shadow: inset 0 0 0 4px var(--color-ink);
		color: var(--color-ink);
	}

	.patch {
		display: flex;
		align-items: center;
		justify-content: center;
		width: min(100%, 23rem);
		aspect-ratio: 1;
		border: 6px solid #fff;
		border-radius: 50%;
		background: var(--color-brand);
		box-shadow: inset 0 0 0 4px var(--color-ink);
		color: var(--color-ink);
		font-family: var(--font-poster);
		rotate: -7deg;
	}

	/* Service names are strips of label tape, stuck on a touch crooked. */
	.tape {
		display: inline-block;
		padding: 0.3rem 0.75rem 0.35rem;
		border-radius: 3px;
		background: #fff;
		color: var(--color-ink);
		font-size: 1.375rem;
		font-weight: 800;
		line-height: 1.15;
		rotate: -1.2deg;
	}
	.tape[data-tone='blue'] {
		background: var(--color-brand);
		rotate: 0.9deg;
	}

	.tag {
		padding: 0.4rem 1rem 0.45rem;
		border-radius: 999px;
		background: #fff;
		color: var(--color-ink);
		font-size: 1.125rem;
		font-weight: 800;
		line-height: 1.2;
	}
	.tag[data-home] {
		background: var(--color-brand);
	}

	.bumper {
		overflow: hidden;
		max-width: 44rem;
		border: 5px solid #fff;
		border-radius: 1.125rem;
		background: #fff;
		color: var(--color-ink);
	}

	@media (min-width: 64rem) {
		.patch {
			width: min(100%, 27rem);
		}
	}
</style>

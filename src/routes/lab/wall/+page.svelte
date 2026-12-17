<script lang="ts">
	// Design D, "Photo wall": the work does the talking. Every photo of the
	// rig goes up at once, edge to edge, with the name, the number and the
	// motto as blocks among them. All the information sits together below in
	// one ruled panel, the way a display ad packs it in.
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

	const photos = [
		{
			area: 'frost',
			src: 'wall_frost',
			alt: 'The Travis Drilling rig and trucks on a frosty morning at sunrise'
		},
		{
			area: 'crew',
			src: 'wall_crew',
			alt: 'A driller in coveralls working at the foot of the rig under a clear blue sky'
		},
		{ area: 'hill', src: 'wall_hill', alt: 'The rig set up on a snowy hilltop, seen from the air' },
		{
			area: 'tree',
			src: 'wall_tree',
			alt: 'The rig, trailer and truck beside a stand of bare aspen in the snow'
		},
		{ area: 'sun', src: 'wall_sun', alt: 'The rig and trucks at sunset' },
		{
			area: 'pit',
			src: 'wall_pit',
			alt: 'A driller at the controls of the rig in a green pasture, cattle behind'
		}
	];
</script>

<svelte:head>
	<title>Design D: Photo wall | Travis Drilling LTD.</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<div class="bg-white">
	<div class="wall">
		{#each photos as photo, i (photo.area)}
			<img
				src="/img/{photo.src}.webp"
				alt={photo.alt}
				style="grid-area: {photo.area}"
				class="h-full w-full object-cover"
				loading={i === 0 ? 'eager' : 'lazy'}
				fetchpriority={i === 0 ? 'high' : undefined}
			/>
		{/each}

		<div class="bg-ink flex flex-col justify-center px-5 py-6 lg:px-7" style="grid-area: name">
			<h1
				class="font-display text-[2.6rem] leading-[0.95] font-extrabold text-white lg:text-[clamp(2rem,3.3vw,3.5rem)]"
			>
				Travis Drilling <span class="text-brand">LTD.</span>
			</h1>
			<p class="mt-3 text-lg leading-snug text-slate-200 lg:text-[clamp(1rem,1.25vw,1.25rem)]">
				{lead}
			</p>
		</div>

		<a
			href={phone.href}
			class="bg-brand text-ink font-poster flex flex-col justify-center px-[7%] uppercase"
			style="grid-area: phone"
		>
			<span class="sr-only">Call {phone.display}</span>
			<span aria-hidden="true">
				<Fit text="(780)" ratio={2.49} tag="span" class="block" />
				<Fit text="974-3184" ratio={2.49} tag="span" class="block" />
			</span>
		</a>

		<div
			class="bg-ink font-poster text-brand flex flex-col justify-center px-[7%]"
			style="grid-area: motto"
		>
			<div class="mx-auto w-full max-w-[38vw] lg:max-w-[13vw]">
				<Fit text={motto[0]} ratio={2.47} />
				<Fit text={motto[1]} ratio={3.5} class="text-white" />
				<Fit text={motto[2]} ratio={1.52} />
			</div>
		</div>
	</div>

	<div class="page-container py-10 lg:py-14">
		<div class="border-ink ad grid border-[3px] lg:grid-cols-[minmax(0,5fr)_minmax(0,4fr)]">
			<section id="services" class="scroll-mt-24 p-4 sm:p-6">
				<h2>What we do</h2>
				<p class="mt-1 leading-snug">{servicesLead}</p>
				<dl class="mt-4">
					{#each services as service (service.title)}
						<div class="border-t border-slate-300 py-2.5">
							<dt class="font-display text-ink text-lg leading-tight font-extrabold">
								{service.title}
							</dt>
							<dd class="leading-snug">{service.description}</dd>
						</div>
					{/each}
				</dl>
			</section>

			<div class="border-ink border-t-[3px] lg:border-t-0 lg:border-l-[3px]">
				<section id="area" class="scroll-mt-24 p-4 sm:p-6">
					<h2>Service area</h2>
					<p class="mt-1 leading-snug">{areaLead}</p>
					<ul class="font-display text-ink mt-3 columns-2 gap-x-4 leading-[1.6] font-bold">
						{#each serviceArea as town (town)}
							<li>{town}</li>
						{/each}
					</ul>
					<p class="mt-3 leading-snug">{areaOutside}</p>
				</section>

				<section id="about" class="border-ink scroll-mt-24 border-t-[3px] p-4 sm:p-6">
					<h2>About Travis Drilling</h2>
					<p class="mt-1 leading-snug">{about}</p>
				</section>

				<section id="contact" class="bg-ink scroll-mt-24 p-4 text-white sm:p-6">
					<h2 class="!text-white">Get an estimate</h2>
					<p class="mt-1 leading-snug text-slate-200">{estimateLead}</p>
					<a href={phone.href} class="font-poster text-brand mt-2 block text-6xl leading-none">
						<span class="sr-only">Call </span>{phone.display}
					</a>
					<p class="mt-4 text-slate-300">Or email</p>
					<CopyEmailButton {email} tone="dark" />
				</section>
			</div>
		</div>
	</div>
</div>

<style>
	.wall {
		display: grid;
		gap: 3px;
		grid-template-columns: 1fr 1fr;
		grid-template-rows: 64vw auto 49vw 49vw 49vw 64vw 64vw;
		grid-template-areas:
			'frost frost'
			'name  name'
			'crew  phone'
			'crew  hill'
			'tree  motto'
			'sun   sun'
			'pit   pit';
		background: #fff;
	}

	.wall > * {
		min-width: 0;
		min-height: 0;
	}

	@media (min-width: 64rem) {
		.wall {
			grid-template-columns: repeat(4, 1fr);
			grid-template-rows: repeat(4, 17.5vw);
			grid-template-areas:
				'frost frost name  crew'
				'frost frost phone crew'
				'hill  tree  sun   sun'
				'motto pit   sun   sun';
		}
	}

	.ad {
		color: var(--color-slate-800);
	}
	.ad h2 {
		font-family: var(--font-display);
		font-size: 1.5rem;
		font-weight: 800;
		line-height: 1.15;
		color: var(--color-ink);
	}
</style>

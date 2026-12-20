<script lang="ts">
	import Clouds from '$lib/Clouds.svelte';
	import DuskCall from '$lib/DuskCall.svelte';
	import { photo } from '$lib/photos';
	import { phone } from '$lib/site';

	const motto = ['Eat Beef', 'Burn Diesel', 'Drill'];

	const crew = photo('crew');
	const pasture = photo('pasture');
	const treeline = photo('treeline');
	const frost = photo('frost');
	const hilltop = photo('hilltop');

	const services = [
		{
			title: 'Water Well Drilling',
			description: 'New water wells drilled for agricultural and residential properties.'
		},
		{
			title: 'Servicing & Repair',
			description: 'Service and repair on existing wells and pressure systems.'
		},
		{
			title: 'Pump Installation & Repair',
			description: 'Supply, installation, and repair of well pumps.'
		},
		{
			title: 'Well Testing',
			description: 'Pressure and yield testing to assess your well’s performance and water supply.'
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

<div class="home">
	<!-- Top: header and headline in the clouds of the summer photo -->
	<Clouds>
		<h1>Water well drilling <em>and service</em></h1>
		<p class="place">for farms and homes around Onoway, Alberta.</p>
	</Clouds>

	<div class="strap">
		<p class="motto">
			{#each motto as line (line)}<span>{line}</span>{/each}
		</p>
	</div>

	<!-- Services: what we do -->
	<section class="services wrap" id="services">
		<h2>Our services</h2>
		<div class="jobs">
			{#each services as service (service.title)}
				<div>
					<h3>{service.title}</h3>
					<p>{service.description}</p>
				</div>
			{/each}
		</div>
	</section>

	<div class="trio">
		<picture>
			<source type="image/avif" srcset={crew.avif} sizes="(max-width: 41rem) 53vw, 22vw" />
			<img
				class="photo crew"
				src={crew.src}
				srcset={crew.webp}
				sizes="(max-width: 41rem) 53vw, 22vw"
				width="900"
				height="1200"
				alt="The crew working at the rig"
				loading="lazy"
				decoding="async"
			/>
		</picture>
		<picture>
			<source type="image/avif" srcset={pasture.avif} sizes="(max-width: 41rem) 47vw, 40vw" />
			<img
				class="photo"
				src={pasture.src}
				srcset={pasture.webp}
				sizes="(max-width: 41rem) 47vw, 40vw"
				width="750"
				height="536"
				alt="Drilling in a cattle pasture"
				loading="lazy"
				decoding="async"
			/>
		</picture>
		<picture>
			<source type="image/avif" srcset={treeline.avif} sizes="(max-width: 41rem) 47vw, 38vw" />
			<img
				class="photo"
				src={treeline.src}
				srcset={treeline.webp}
				sizes="(max-width: 41rem) 47vw, 38vw"
				width="1200"
				height="900"
				alt="Rig and trucks in a snowy clearing"
				loading="lazy"
				decoding="async"
			/>
		</picture>
	</div>

	<!-- About: who we are -->
	<div class="sky sky-about" id="about">
		<div class="skytext">
			<section class="about">
				<h2>About Travis Drilling</h2>
				<p>
					Travis Drilling is a locally owned and operated water well business based in Onoway,
					Alberta. We drill new wells and look after existing ones for farms and homes across the
					area.
				</p>
			</section>
		</div>
		<div class="skyphoto">
			<picture>
				<source type="image/avif" srcset={frost.avif} sizes="100vw" />
				<img
					class="photo"
					src={frost.src}
					srcset={frost.webp}
					sizes="100vw"
					width="2000"
					height="1500"
					alt="Drilling on a frosty morning"
					loading="lazy"
					decoding="async"
				/>
			</picture>
		</div>
	</div>

	<!-- Service area: where we work -->
	<div class="sky sky-area" id="area">
		<div class="skytext">
			<section class="area">
				<h2>Service area</h2>
				<p>Based in Onoway. We work in these communities:</p>
				<ul aria-label="Towns served">
					{#each serviceArea as town (town)}
						<li>{town}</li>
					{/each}
				</ul>
				<p>
					Surrounding areas are covered too. Call
					<a href={phone.href}>{phone.display}</a> to check.
				</p>
			</section>
		</div>
		<div class="skyphoto">
			<picture>
				<source type="image/avif" srcset={hilltop.avif} sizes="100vw" />
				<img
					class="photo"
					src={hilltop.src}
					srcset={hilltop.webp}
					sizes="100vw"
					width="2000"
					height="1500"
					alt="Rig at work on a hilltop in Alberta"
					loading="lazy"
					decoding="async"
				/>
			</picture>
		</div>
	</div>

	<!-- Contact: the call -->
	<section id="contact">
		<DuskCall>
			<h2>Get an estimate</h2>
			<p class="text-balance">Need a new well, a pump repair, or a well test? Give us a call.</p>
		</DuskCall>
	</section>
</div>

<style>
	/* Lengths were drawn against an 18px base, so the page sets that size itself. */
	.home {
		--blue: var(--color-brand);
		--ink: var(--color-ink);
		--deep: var(--color-brand-deep);
		--space: clamp(4.1625rem, 7vw, 7.875rem);
		--gap: 6px;
		font: 1.125rem/1.44 var(--font-sans);
		color: var(--ink);
		background: white;
		overflow-x: clip;
	}
	a {
		text-underline-offset: 0.22em;
	}
	a:focus-visible {
		outline: 3px solid var(--blue);
		outline-offset: 3px;
	}
	h1,
	h2,
	h3 {
		font-family: var(--font-display);
		font-weight: 400;
		letter-spacing: -0.026em;
		word-spacing: 0.06em;
		text-wrap: balance;
	}
	h2 {
		font-size: clamp(2.07rem, 3.26vw, 3.4312rem);
		line-height: 1.15;
		margin: 0 0 0.48em;
	}
	h3 {
		font-size: clamp(1.2375rem, 1.6vw, 1.6312rem);
		line-height: 1.26;
		color: var(--deep);
		margin: 0 0 0.28em;
	}
	@media (width > 54rem) {
		.sky,
		section {
			scroll-margin-top: 4.5rem;
		}
	}
	.wrap {
		width: min(88%, 72rem);
		margin-inline: auto;
	}
	.photo {
		display: block;
		max-width: none;
		object-fit: cover;
	}

	/* Top: the headline is set in the clouds of the summer photo */
	h1 {
		max-width: 8.55em;
		margin: auto;
		font-size: clamp(2.7rem, 4.8vw, 5.9062rem);
		line-height: 1.065;
		text-transform: uppercase;
	}
	h1 em {
		display: block;
		font: inherit;
	}
	.place {
		max-width: 17em;
		margin: 0.85em auto 0;
		font:
			500 clamp(1.125rem, 1.67vw, 1.6538rem) / 1.4 'Bitter',
			Georgia,
			serif;
		text-wrap: balance;
		text-shadow:
			0 1px 6px white,
			0 0 16px white;
	}
	/* Motto band */
	.strap {
		padding: 0.6188rem 0 2.7rem;
		background: var(--ink);
		color: white;
		text-align: center;
	}
	.motto {
		display: flex;
		align-items: center;
		gap: 0.58em;
		width: fit-content;
		margin: auto;
		font:
			400 clamp(1.7438rem, 3.1vw, 3.5437rem) / 1.1 'Sancreek',
			Georgia,
			serif;
		text-transform: uppercase;
	}
	.motto span {
		display: flex;
		align-items: center;
		white-space: nowrap;
	}
	.motto span + span::before {
		content: '';
		width: 0.2em;
		height: 0.2em;
		margin-right: 0.7em;
		background: var(--blue);
		transform: rotate(45deg);
	}

	/* Sky sections: the words sit in the sky of the section's own photo */
	.sky {
		position: relative;
		isolation: isolate;
		overflow: hidden;
		background: white;
	}
	.skyphoto {
		position: absolute;
		inset: 0;
		z-index: -1;
	}
	.skyphoto .photo {
		position: absolute;
		left: 0;
		width: 100%;
		height: auto;
		aspect-ratio: 4 / 3;
	}
	.skyphoto::before {
		content: '';
		position: absolute;
		inset: 0;
		z-index: 1;
	}
	.skytext {
		position: relative;
		width: min(88%, 72rem);
		margin: auto;
	}
	.skytext section {
		width: 44%;
	}
	.about p {
		max-width: 42ch;
		font-size: clamp(1.2375rem, 1.55vw, 1.485rem);
	}

	/* The words sit straight on the pale side of this photo's own sky. The white at
	   the top is gone before it reaches the rig's mast. */
	.sky-about {
		height: max(54vw, 38.25rem);
	}
	.sky-about .skytext {
		padding-top: 5.2vw;
	}
	.sky-about .photo {
		top: -3vw;
		mask-image: linear-gradient(
			transparent 4%,
			#0000001f 6.5%,
			#00000061 9.5%,
			#000000b3 12.5%,
			black 15.5%
		);
	}
	.sky-about .skyphoto::before {
		display: none;
	}
	/* On narrower wide screens the words stay wide enough to end above the trees. */
	@media (min-width: 54.01rem) {
		.about {
			min-width: 24rem;
		}
	}

	.sky-area {
		height: max(59vw, 46.125rem);
	}
	.sky-area .skytext {
		padding-top: clamp(1.8rem, 2.4vw, 3rem);
	}
	.sky-area .skytext section {
		width: 47%;
		margin-left: auto;
	}
	.sky-area .photo {
		bottom: -19vw;
		mask-image: linear-gradient(transparent 3%, black 30%);
	}
	/* The white stays in the photo's own sky and is gone before the treeline. */
	.sky-area .skyphoto::before {
		background: radial-gradient(
			ellipse 38% 36% at 74% 17%,
			white 34%,
			#ffffffd4 64%,
			transparent 98%
		);
	}

	/* Services */
	.services {
		max-width: 58.5rem;
		padding-block: var(--space);
	}
	.services h2 {
		margin-bottom: 0.75em;
	}
	/* Read down the first column, then down the second; each pair shares a row. */
	.jobs {
		display: grid;
		grid-template-columns: 1fr 1fr;
		grid-template-rows: repeat(3, auto);
		grid-auto-flow: column;
		gap: 1.7438rem 8%;
	}
	.jobs p {
		max-width: 39ch;
		font-size: 1.2038rem;
	}

	/* Three job photos in a strip, each shown whole */
	.trio {
		display: grid;
		grid-template-columns: 0.75fr 1.4fr 1.333fr;
		grid-template-rows: minmax(0, 1fr);
		gap: var(--gap);
		aspect-ratio: 3.483;
	}
	.trio .photo {
		width: 100%;
		height: 100%;
		min-height: 0;
	}

	/* Service area: towns in columns, read down, home base first */
	.area ul {
		columns: 3;
		column-gap: 1.5rem;
		margin: 1.4062rem 0;
		font-weight: 640;
		line-height: 1.75;
	}
	.area li {
		break-inside: avoid;
		white-space: nowrap;
	}
	.area p a {
		color: var(--deep);
		font-weight: 700;
		text-decoration: underline;
		white-space: nowrap;
	}

	@media (max-width: 54rem) {
		h1 {
			font-size: min(8.7vw, 3.4875rem);
		}
		.place {
			text-shadow: none;
		}
		.strap {
			padding-bottom: 1.9125rem;
		}
		.area ul {
			columns: 2;
		}
		.motto {
			font-size: min(4.95vw, 2.025rem);
		}

		/* Words first, then the photo fading in beneath them */
		.sky {
			height: auto;
		}
		.sky .skytext {
			padding-top: var(--space);
		}
		.skytext section,
		.sky-area .skytext section {
			width: auto;
			max-width: 33.75rem;
			margin: 0;
		}
		.skyphoto {
			position: relative;
			inset: auto;
			margin-top: -4vw;
		}
		.skyphoto .photo {
			position: relative;
			top: auto;
			bottom: auto;
		}
		.skyphoto::before {
			display: none;
		}
		/* Carry the frost photo's sky up behind the copy. The mast starts 12vw
		   into the photo, so the white ends just above it. */
		.sky-about {
			--overlap: 11vw;
			background: linear-gradient(to right, #8aa7c9, #557fae, #31649a);
		}
		.sky-about .skytext {
			width: 100%;
			padding: clamp(2.5rem, 11vw, 4rem) 6% calc(1.8rem + var(--overlap));
			background:
				linear-gradient(white, #ffffffad calc(100% - 8.5rem), transparent),
				radial-gradient(ellipse 110% 100% at top left, white, #ffffff99 74%, transparent);
		}
		.about h2 {
			font-size: clamp(1.4375rem, 7.2vw, 2.07rem);
			margin-bottom: 0.55em;
		}
		.about p {
			font-size: 1.18rem;
			line-height: 1.48;
		}
		.sky-about .skyphoto {
			margin-top: calc(-1 * var(--overlap));
		}
		.sky-about .photo {
			mask-image: linear-gradient(transparent, black 6%);
		}
		.sky-area .photo {
			aspect-ratio: 1.42;
			object-position: 35% 22%;
			mask-image: linear-gradient(transparent 3%, black 30%);
		}
	}

	@media (max-width: 41rem) {
		/* The tall photo beside the two wide ones; the tracks follow the photos' own
		   shapes, so all three are still shown whole. */
		.trio {
			grid-template-columns: 1.098fr 1fr;
			grid-template-rows: 0.714fr 0.75fr;
			aspect-ratio: 1.433;
		}
		.trio .crew {
			grid-row: 1 / 3;
		}
		.services {
			max-width: 29.25rem;
		}
		.jobs {
			display: flex;
			flex-direction: column;
		}
	}
</style>

<script lang="ts">
	import type { Snippet } from 'svelte';
	import SkyHeader from '$lib/SkyHeader.svelte';
	import { photo } from '$lib/photos';

	// How Home opens: the header and the headline set in the clouds of the summer
	// photo, with the rig working below them.
	let { children }: { children: Snippet } = $props();

	const summer = photo('summer');
	const sizes = '(max-width: 54rem) 112vw, 104vw';
</script>

<div class="clouds">
	<SkyHeader />

	<div class="top">
		{@render children()}
	</div>

	<div class="frame">
		<picture>
			<source type="image/avif" srcset={summer.avif} {sizes} />
			<img
				class="photo"
				src={summer.src}
				srcset={summer.webp}
				{sizes}
				width="1600"
				height="1200"
				alt="Drilling rig and water truck under summer clouds"
				fetchpriority="high"
			/>
		</picture>
	</div>
</div>

<style>
	.clouds {
		/* Fills a short page, so the photo always reaches the last line. */
		flex-grow: 1;
		position: relative;
		isolation: isolate;
		overflow: hidden;
		background: white;
		color: var(--color-ink);
		font: 1.125rem/1.44 var(--font-sans);
	}
	/* How much of the photo shows under the words. On a screen about as tall as a
	   laptop's, --short is what the first screen is over by; the space above the
	   words and the photo under them each give some back, so the band below the
	   photo is not cut by the fold. */
	.clouds {
		--short: clamp(0px, calc(66.5vw - 100svh), 4vw);
	}
	.clouds::after {
		content: '';
		display: block;
		height: calc(24vw - var(--short) * 0.4);
	}
	.top {
		position: relative;
		z-index: 1;
		width: 45%;
		margin: max(2rem, calc(5.5vw - var(--short) * 0.6)) 5% 0 auto;
		text-align: center;
	}
	.frame {
		position: absolute;
		inset: auto 0 0;
		z-index: -1;
		height: 100%;
		overflow: hidden;
	}
	.photo {
		display: block;
		max-width: none;
		object-fit: cover;
		position: absolute;
		bottom: -11vw;
		left: -4%;
		width: 104%;
		height: auto;
		aspect-ratio: 4 / 3;
		mask-image: linear-gradient(transparent 13%, black 37%);
	}
	.frame::before {
		content: '';
		position: absolute;
		inset: 0;
		z-index: 1;
		background: radial-gradient(
			ellipse 35% 56% at 73% 27%,
			white 8%,
			#ffffffdc 47%,
			transparent 92%
		);
	}
	.frame::after {
		content: '';
		position: absolute;
		inset: 0;
		background: linear-gradient(transparent 85%, var(--color-ink));
	}

	@media (max-width: 54rem) {
		.clouds {
			/* Keep the fixed header above the other photo sections. */
			z-index: 2;
			padding-top: var(--mobile-header-height);
		}
		.top {
			width: 94%;
			margin: 1.6312rem auto 0;
		}
		.clouds::after {
			height: 61vw;
		}
		/* On a short page the photo grows to meet the words, cropping its sides. */
		.photo {
			bottom: -10vw;
			left: -5%;
			width: 112%;
			min-height: calc(100% - 19rem);
			mask-image: linear-gradient(transparent 8%, black 34%);
		}
		.frame::before {
			display: none;
		}
	}
</style>

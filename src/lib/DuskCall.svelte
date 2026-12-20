<script lang="ts">
	import type { Snippet } from 'svelte';
	import CopyEmailButton from '$lib/CopyEmailButton.svelte';
	import Crest from '$lib/Crest.svelte';
	import PhoneLink from '$lib/PhoneLink.svelte';
	import SkyHeader from '$lib/SkyHeader.svelte';
	import { photo } from '$lib/photos';
	import { email } from '$lib/site';

	// The closing call: heading and a line of text (passed in), then the phone
	// number and email, centred under the mountain in the dusk sky of the sunset photo.
	// On a page of its own it also carries the header, in white, at the top of the sky,
	// and can take a last line under the email.
	let {
		children,
		after,
		header = false,
		showEmail = true
	}: {
		children: Snippet;
		after?: Snippet;
		header?: boolean;
		showEmail?: boolean;
	} = $props();

	const sunset = photo('sunset');
</script>

<div class="dusk" class:page={header} data-call-block>
	{#if header}<SkyHeader tone="dark" />{/if}
	<div class="words">
		<Crest />
		{@render children()}
		<PhoneLink size="big" tone="dark" cue="plate" />
		{#if showEmail}
			<p class="mail">
				<CopyEmailButton {email} tone="dark" textClass="font-semibold underline" />
			</p>
		{/if}
		{@render after?.()}
	</div>
	<div class="ground">
		<!-- With the header this block opens the page, so its photo loads first. -->
		<picture>
			<source type="image/avif" srcset={sunset.avif} sizes="100vw" />
			<img
				class="photo"
				src={sunset.src}
				srcset={sunset.webp}
				sizes="100vw"
				width="2000"
				height="1500"
				alt="Sunset behind the trucks"
				loading={header ? 'eager' : 'lazy'}
				fetchpriority={header ? 'high' : 'auto'}
				decoding="async"
			/>
		</picture>
	</div>
</div>

<style>
	.dusk {
		flex-grow: 1;
		position: relative;
		isolation: isolate;
		overflow: hidden;
		background: var(--color-ink);
		color: white;
		font: 1.125rem/1.44 var(--font-sans);
	}
	.words {
		position: relative;
		width: min(88%, 72rem);
		margin: auto;
		padding-top: var(--space, clamp(4.1625rem, 7vw, 7.875rem));
		text-align: center;
	}
	.words > :global(*) {
		margin-inline: auto;
	}
	.words > :global(p) {
		max-width: 24em;
	}
	.words > :global(.phone) {
		margin: 0.5em auto 0.1em;
	}
	.page .words {
		padding-top: 1rem;
	}
	.page .photo {
		aspect-ratio: 1.8;
	}
	.ground {
		position: relative;
		z-index: -1;
		margin-top: -4vw;
	}
	.photo {
		display: block;
		max-width: none;
		width: 100%;
		height: auto;
		object-fit: cover;
		aspect-ratio: 1.4;
		object-position: 50% 40%;
		mask-image: linear-gradient(transparent 2%, black 32%);
	}

	@media (max-width: 54rem) {
		/* A short page still ends on the photo: the sky between words and photo takes up the slack. */
		.page {
			padding-top: var(--mobile-header-height);
			display: flex;
			flex-direction: column;
		}
		.page .words {
			flex: 1 0 auto;
		}

		.words > :global(.phone) {
			margin-block: 0.46em 0.25em;
		}
		/* On a phone the same dusk runs down behind the words into the photo's sky. */
		.dusk {
			background: linear-gradient(
				var(--color-ink) 0,
				#172130 16%,
				#27344a 34%,
				#3d4c64 50%,
				#5d7089 64%
			);
		}
	}

	@media (min-width: 54.01rem) {
		/* The dusk sky is carried up behind the words, so the dark never sits as a flat slab,
		   and the block stays clear of the flag at the top of the rig mast. */
		.dusk {
			--pt: max(15vw, calc(22.5rem - 7.75vw));
			height: calc(var(--pt) + 62vw);
			background: linear-gradient(
				var(--color-ink) 0,
				#172130 calc(var(--pt) * 0.34),
				#27344a calc(var(--pt) * 0.72),
				#3d4c64 calc(var(--pt) + 1vw),
				#5d7089 calc(var(--pt) + 13vw),
				#5d7089 100%
			);
		}
		.words {
			padding-top: 4.4vw;
		}
		/* With the header and a longer block above it, the photo is pulled up so the
		   words end just over the flag and the page is no taller than it must be. */
		.page {
			--pt: calc(max(15vw, 22.5rem - 7.75vw) + 8rem);
		}
		.page .words {
			padding-top: 1.2vw;
		}
		.ground {
			position: absolute;
			inset: 0;
			margin: 0;
		}
		.photo,
		.page .photo {
			position: absolute;
			left: 0;
			bottom: -13vw;
			aspect-ratio: 4 / 3;
			object-position: 50% 50%;
			mask-image: linear-gradient(transparent 0, black 24%);
		}
	}
</style>

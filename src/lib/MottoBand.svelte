<script lang="ts">
	// One line of the owner's motto, lettered into the sky of a job-site photo.
	// The lettering is masked with a "sky map" of the same photo, so the rig,
	// trees and trucks stand in front of it, the way a magazine title sits
	// behind the person on the cover. All measures are in cqw (percent of the
	// band's width), so the composition is identical at every screen size.
	let {
		line,
		photo,
		alt,
		tall,
		wide
	}: {
		line: string;
		/** Base name in /static/img: band_<photo>_{tall,wide}.webp and their _sky masks. */
		photo: string;
		alt: string;
		/** Lettering on phones: [left, top, extra space between words], in cqw. */
		tall: [number, number, number?];
		/** Lettering from 640px up: [left, top, extra space between words], in cqw. */
		wide: [number, number, number?];
	} = $props();

	const img = $derived(`/img/band_${photo}`);
</script>

<div
	class="band bg-ink relative overflow-hidden"
	style="--sky-tall: url({img}_tall_sky.webp); --sky-wide: url({img}_wide_sky.webp); --x-tall: {tall[0]}cqw; --y-tall: {tall[1]}cqw; --gap-tall: {tall[2] ??
		0}cqw; --x-wide: {wide[0]}cqw; --y-wide: {wide[1]}cqw; --gap-wide: {wide[2] ?? 0}cqw;"
>
	<picture>
		<source media="(min-width: 40rem)" srcset="{img}_wide.webp" />
		<img
			src="{img}_tall.webp"
			{alt}
			width="800"
			height="1000"
			class="block aspect-[4/5] w-full object-cover sm:aspect-[16/9]"
			loading="lazy"
		/>
	</picture>
	<div class="shade absolute inset-x-0 top-0" aria-hidden="true"></div>
	<p class="line font-poster absolute inset-0 text-white uppercase">
		<span>{line}</span>
	</p>
</div>

<style>
	.band {
		container-type: inline-size;
	}
	/* Deepens the sky a little so white lettering holds on a pale one. */
	.shade {
		height: 62%;
		background: linear-gradient(rgb(11 17 23 / 0.5), rgb(11 17 23 / 0));
	}
	.line {
		font-size: 23cqw;
		line-height: 1;
		-webkit-mask: var(--sky-tall) 0 0 / 100% 100% no-repeat;
		mask: var(--sky-tall) 0 0 / 100% 100% no-repeat;
	}
	.line span {
		position: absolute;
		left: var(--x-tall);
		top: var(--y-tall);
		word-spacing: var(--gap-tall);
		white-space: nowrap;
	}
	@media (min-width: 40rem) {
		.line {
			font-size: 17cqw;
			-webkit-mask-image: var(--sky-wide);
			mask-image: var(--sky-wide);
		}
		.line span {
			left: var(--x-wide);
			top: var(--y-wide);
			word-spacing: var(--gap-wide);
		}
	}
</style>

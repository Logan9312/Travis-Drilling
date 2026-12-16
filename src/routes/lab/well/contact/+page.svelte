<script lang="ts">
	import { ArrowRight } from 'lucide-svelte';
	import CallButton from '$lib/CallButton.svelte';
	import CopyEmailButton from '$lib/CopyEmailButton.svelte';
	import { email, location } from '$lib/site';
	import { copy } from '../../content';
	import Bore from '../Bore.svelte';
</script>

<svelte:head>
	<title>C: Well, Contact | Travis Drilling LTD.</title>
</svelte:head>

<div class="well">
	<picture>
		<source media="(min-width: 48rem)" srcset="/img/hilltop_surface.webp" />
		<img
			src="/img/hilltop_surface_portrait.webp"
			alt="The Travis Drilling rig set up on a grassy hilltop, seen from the air late in the day"
			width="780"
			height="690"
			fetchpriority="high"
			class="border-ink block aspect-[780/690] max-h-[34svh] w-full border-b-[3px] object-cover object-bottom md:aspect-[1410/640] md:max-h-[38svh]"
		/>
	</picture>

	<div class="relative">
		<Bore />

		<section class="well-col bg-white pt-10 pb-14 md:pt-14 md:pb-20">
			<h1 class="well-mark font-display text-4xl font-extrabold sm:text-6xl">
				{copy.contactTitle}
			</h1>
			<p class="mt-5 max-w-xl text-xl leading-relaxed text-slate-700">{copy.contactLead}</p>
		</section>

		<section class="well-col relative bg-slate-100 pt-10 pb-16 md:pt-14 md:pb-24">
			<svg class="well-seam text-slate-100" viewBox="0 0 1440 32" preserveAspectRatio="none">
				<path fill="currentColor" d="M0 18C120 6 260 26 420 16S700 4 880 14s300 14 560-4v22H0z" />
			</svg>

			<dl class="max-w-3xl divide-y divide-slate-400 border-y border-slate-400">
				<div class="grid gap-3 py-6 sm:grid-cols-[8rem_1fr] sm:items-center sm:gap-8">
					<dt class="font-display text-lg font-extrabold">Phone</dt>
					<dd><CallButton surface="light" class="w-full sm:w-auto" /></dd>
				</div>
				<div class="grid gap-2 py-6 sm:grid-cols-[8rem_1fr] sm:items-baseline sm:gap-8">
					<dt class="font-display text-lg font-extrabold">Email</dt>
					<dd><CopyEmailButton {email} textClass="text-lg font-bold sm:text-xl" /></dd>
				</div>
				<div class="grid gap-2 py-6 sm:grid-cols-[8rem_1fr] sm:items-baseline sm:gap-8">
					<dt class="font-display text-lg font-extrabold">Location</dt>
					<dd>
						<p class="text-xl font-bold">{location}, Canada</p>
						<a
							href="/lab/well#area"
							class="decoration-ink mt-1 inline-flex min-h-11 items-center gap-1.5 font-bold underline decoration-2 underline-offset-4"
						>
							{copy.townsLink}
							<ArrowRight class="h-4 w-4" aria-hidden="true" />
						</a>
					</dd>
				</div>
			</dl>
		</section>

		<div class="bg-brand h-28 md:h-36" aria-hidden="true"></div>
	</div>
</div>

<script lang="ts">
	import { ArrowRight } from 'lucide-svelte';
	import CallButton from '$lib/CallButton.svelte';
	import CopyEmailButton from '$lib/CopyEmailButton.svelte';
	import { email, location } from '$lib/site';
	import { copy } from '../../content';
</script>

<svelte:head>
	<title>B: Daylight, Contact | Travis Drilling LTD.</title>
</svelte:head>

<section class="lg:grid lg:grid-cols-[55fr_45fr]">
	<div class="lg:sticky lg:top-16 lg:h-[calc(100svh-4rem)]">
		<img
			src="/img/sunset_800.webp"
			srcset="/img/sunset_800.webp 800w, /img/sunset_1600.webp 1600w"
			sizes="(min-width: 64rem) 60vw, 100vw"
			alt="Travis Drilling's trucks and drill mast on a snowy field as the sun sets behind them"
			width="800"
			height="745"
			fetchpriority="high"
			class="aspect-[4/3] h-full w-full object-cover object-[60%_55%] lg:aspect-auto"
		/>
	</div>

	<div
		class="flex flex-col justify-center px-5 py-12 sm:px-8 sm:py-16 lg:min-h-[calc(100svh-4rem)] lg:px-12 lg:py-20 xl:px-20"
	>
		<div class="max-w-xl">
			<h1 class="dl-display text-5xl sm:text-6xl">{copy.contactTitle}</h1>
			<p class="mt-5 text-xl leading-relaxed text-slate-200">{copy.contactLead}</p>

			<dl class="mt-9 border-t border-white/15">
				<div class="border-b border-white/15 py-6">
					<dt class="dl-display text-lg text-slate-300">Phone</dt>
					<dd class="mt-3"><CallButton class="w-full sm:w-auto" /></dd>
				</div>
				<div class="border-b border-white/15 py-6">
					<dt class="dl-display text-lg text-slate-300">Email</dt>
					<dd class="mt-2">
						<CopyEmailButton {email} tone="dark" textClass="text-lg font-bold sm:text-xl" />
					</dd>
				</div>
				<div class="border-b border-white/15 py-6">
					<dt class="dl-display text-lg text-slate-300">Location</dt>
					<dd class="mt-2">
						<p class="text-xl font-bold">{location}, Canada</p>
						<a
							href="/lab/daylight#area"
							class="text-brand mt-1 inline-flex min-h-11 items-center gap-1.5 font-bold underline-offset-4 hover:underline"
						>
							{copy.townsLink}
							<ArrowRight class="h-4 w-4" aria-hidden="true" />
						</a>
					</dd>
				</div>
			</dl>
		</div>
	</div>
</section>

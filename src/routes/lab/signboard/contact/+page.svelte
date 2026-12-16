<script lang="ts">
	import { ArrowRight } from 'lucide-svelte';
	import CopyEmailButton from '$lib/CopyEmailButton.svelte';
	import { email, location, phone } from '$lib/site';
	import { copy } from '../../content';
</script>

<svelte:head>
	<title>A: Signboard, Contact | Travis Drilling LTD.</title>
</svelte:head>

<section class="sb-page pt-2 pb-20 lg:pt-3 lg:pb-28">
	<div class="sb-measure">
		<div class="bg-brand h-3 sm:h-4 lg:h-6" aria-hidden="true"></div>
		<h1 class="sb-black pt-[2.6cqw] pb-[2.8cqw] -ml-[0.03em] text-[11.8cqw]">
			{copy.contactTitle}
		</h1>
		<div class="bg-brand h-3 sm:h-4 lg:h-6" aria-hidden="true"></div>

		<p class="mt-8 max-w-3xl text-xl leading-snug lg:mt-10 lg:text-2xl">{copy.contactLead}</p>

		<dl class="border-ink mt-10 border-t-4 lg:mt-14">
			<div
				class="border-ink grid gap-x-8 gap-y-2 border-b-2 py-6 sm:grid-cols-[9rem_minmax(0,1fr)] sm:items-baseline lg:grid-cols-[14rem_minmax(0,1fr)] lg:py-8"
			>
				<dt class="sb-wide text-lg">Phone</dt>
				<dd>
					<a
						href={phone.href}
						class="sb-black decoration-brand block w-fit text-[clamp(2.1rem,6.6cqw,6rem)] whitespace-nowrap underline decoration-[0.08em] underline-offset-[0.14em] [text-decoration-skip-ink:none]"
					>
						<span class="sr-only">Call </span>{phone.display}
					</a>
				</dd>
			</div>

			<div
				class="border-ink grid gap-x-8 gap-y-2 border-b-2 py-6 sm:grid-cols-[9rem_minmax(0,1fr)] sm:items-baseline lg:grid-cols-[14rem_minmax(0,1fr)] lg:py-8"
			>
				<dt class="sb-wide text-lg">Email</dt>
				<dd><CopyEmailButton {email} textClass="text-xl font-bold sm:text-2xl" /></dd>
			</div>

			<div
				class="border-ink grid gap-x-8 gap-y-2 border-b-2 py-6 sm:grid-cols-[9rem_minmax(0,1fr)] sm:items-baseline lg:grid-cols-[14rem_minmax(0,1fr)] lg:py-8"
			>
				<dt class="sb-wide text-lg">Location</dt>
				<dd>
					<p class="sb-wide text-2xl lg:text-3xl">{location}, Canada</p>
					<a
						href="/lab/signboard#area"
						class="decoration-brand mt-2 inline-flex min-h-11 items-center gap-2 text-lg font-bold underline decoration-4 underline-offset-8"
					>
						{copy.townsLink}
						<ArrowRight class="h-5 w-5" aria-hidden="true" />
					</a>
				</dd>
			</div>
		</dl>

		<img
			src="/img/sunset_800.webp"
			srcset="/img/sunset_800.webp 800w, /img/sunset_1600.webp 1600w"
			sizes="(min-width: 96rem) 90rem, 94vw"
			alt="Travis Drilling's trucks and drill mast on a snowy field as the sun sets behind them"
			width="800"
			height="745"
			loading="lazy"
			class="mt-12 aspect-[4/3] w-full object-cover object-[50%_55%] md:aspect-[16/9] lg:mt-16"
		/>
	</div>
</section>

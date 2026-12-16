<script lang="ts">
	import { ArrowRight } from 'lucide-svelte';
	import CallButton from '$lib/CallButton.svelte';
	import CopyEmailButton from '$lib/CopyEmailButton.svelte';
	import SectionHeading from '$lib/SectionHeading.svelte';
	import { email, location, phone } from '$lib/site';
</script>

<svelte:head>
	<title>Contact | Travis Drilling LTD.</title>
	<meta
		name="description"
		content="Contact Travis Drilling for water well drilling and service in Onoway, Alberta. Call {phone.display}."
	/>
</svelte:head>

<section class="py-12 sm:py-20">
	<div
		class="page-container grid items-start gap-x-14 gap-y-12 lg:grid-cols-[minmax(0,1fr)_24rem] xl:grid-cols-[minmax(0,1fr)_28rem]"
	>
		<div>
			<SectionHeading title="Contact us" level={1}>
				Call or email about a well, a pump, or anything else. Based in Onoway, serving the
				surrounding area.
			</SectionHeading>

			<!-- The details on the sign, like the card pinned up at the co-op. -->
			<dl class="sign divide-wheat/70 mt-10 max-w-2xl divide-y divide-dashed px-6 py-3 sm:px-10">
				<div class="grid gap-3 py-6 sm:grid-cols-[8rem_1fr] sm:items-center sm:gap-8">
					<dt class="font-display text-ink text-xl font-bold">Phone</dt>
					<dd>
						<CallButton surface="light" class="w-full sm:w-auto" />
					</dd>
				</div>

				<div class="grid gap-2 py-6 sm:grid-cols-[8rem_1fr] sm:items-baseline sm:gap-8">
					<dt class="font-display text-ink text-xl font-bold">Email</dt>
					<dd>
						<CopyEmailButton {email} textClass="text-lg font-bold sm:text-xl" />
					</dd>
				</div>

				<div class="grid gap-2 py-6 sm:grid-cols-[8rem_1fr] sm:items-baseline sm:gap-8">
					<dt class="font-display text-ink text-xl font-bold">Location</dt>
					<dd>
						<p class="text-ink text-xl font-bold">{location}, Canada</p>
						<a
							href="/#area"
							class="text-ink decoration-brand hover:decoration-ink mt-1 inline-flex min-h-10 items-center gap-1.5 font-bold underline decoration-[3px] underline-offset-4"
						>
							Towns we serve
							<ArrowRight class="h-4 w-4" aria-hidden="true" />
						</a>
					</dd>
				</div>
			</dl>
		</div>

		<div class="print">
			<img
				src="/img/frost_hero_portrait.webp"
				alt="Travis Drilling's rig and trucks on a frosted field at sunrise"
				width="800"
				height="1200"
				class="aspect-[4/3] w-full object-cover object-[50%_45%] lg:aspect-[4/5]"
				loading="lazy"
			/>
		</div>
	</div>
</section>

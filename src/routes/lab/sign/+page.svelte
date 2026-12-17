<script lang="ts">
	// Design C, "Sign": the whole site on one screen, like a sign at the end
	// of the lane. One photo, the name, the motto, the number, and four
	// panels that open over the photo. Nothing to scroll.
	import CallButton from '$lib/CallButton.svelte';
	import CopyEmailButton from '$lib/CopyEmailButton.svelte';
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
	import { email, navItems, phone } from '$lib/site';

	// The four panel names are the site's own menu words.
	const [servicesTab, areaTab, aboutTab, contactTab] = navItems.map((item) => item.label);
</script>

<svelte:head>
	<title>Design C: Sign | Travis Drilling LTD.</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<div class="sign bg-ink relative flex flex-col lg:flex-row">
	<div class="relative min-h-64 grow">
		<picture>
			<source media="(min-width: 64rem)" srcset="/img/frost_hero.webp" />
			<img
				src="/img/sign_tall.webp"
				alt="A driller in coveralls working at the foot of the Travis Drilling rig under a clear blue sky"
				class="absolute inset-0 h-full w-full object-cover object-[50%_35%] lg:object-[57%_60%]"
				fetchpriority="high"
			/>
		</picture>
		<div
			class="from-ink/65 pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b to-transparent"
			aria-hidden="true"
		></div>
		<div class="relative px-5 pt-6 sm:px-8 sm:pt-8 lg:px-12 lg:pt-12">
			<h1
				class="font-display text-[2.75rem] leading-[0.95] font-extrabold text-white sm:text-6xl lg:text-7xl"
			>
				Travis Drilling <span class="text-brand">LTD.</span>
			</h1>
			<p class="mt-3 max-w-md text-lg leading-snug font-bold text-white sm:text-xl">{lead}</p>
		</div>
	</div>

	<div class="controls flex shrink-0 flex-col lg:justify-end">
		<p
			class="font-poster text-brand flex items-center justify-center gap-2.5 px-3 text-[1.7rem] leading-none tracking-wide uppercase lg:flex-col lg:items-start lg:gap-0 lg:px-8 lg:pb-8 lg:text-8xl lg:leading-[0.9] lg:tracking-normal"
		>
			{#each motto as line, i (line)}
				{#if i > 0}<span class="h-1.5 w-1.5 bg-white lg:hidden" aria-hidden="true"></span>{/if}
				<span class="whitespace-nowrap">{line}</span>
			{/each}
		</p>
		<a href={phone.href} class="call font-poster bg-brand text-ink block text-center leading-none">
			<span class="sr-only">Call </span>{phone.display}
		</a>
		<div class="tabs grid grid-cols-4">
			<details name="sign">
				<summary>{servicesTab}</summary>
				<div class="panel">
					<h2>What we do</h2>
					<p class="mt-1.5 text-lg leading-snug">{servicesLead}</p>
					<ul class="mt-5 grid gap-x-10 gap-y-4 lg:grid-cols-2">
						{#each services as service (service.title)}
							<li>
								<h3 class="font-display text-ink text-xl leading-tight font-extrabold">
									{service.title}
								</h3>
								<p class="mt-0.5 leading-snug">{service.description}</p>
							</li>
						{/each}
					</ul>
				</div>
			</details>
			<details name="sign">
				<summary>{areaTab}</summary>
				<div class="panel">
					<h2>Service area</h2>
					<p class="mt-1.5 text-lg leading-snug">{areaLead}</p>
					<ul class="font-display text-ink mt-5 columns-2 gap-x-6 text-xl leading-[1.75] font-bold">
						{#each serviceArea as town (town)}
							<li>{town}</li>
						{/each}
					</ul>
					<p class="mt-5 text-lg leading-snug">{areaOutside}</p>
				</div>
			</details>
			<details name="sign">
				<summary>{aboutTab}</summary>
				<div class="panel">
					<h2>About Travis Drilling</h2>
					<p class="text-ink mt-3 text-2xl leading-snug">{about}</p>
				</div>
			</details>
			<details name="sign">
				<summary>{contactTab}</summary>
				<div class="panel">
					<h2>Get an estimate</h2>
					<p class="mt-1.5 text-xl leading-snug">{estimateLead}</p>
					<CallButton surface="light" class="mt-6 w-full sm:w-auto" />
					<p class="mt-7">Or email</p>
					<CopyEmailButton {email} />
				</div>
			</details>
		</div>
	</div>
</div>

<style>
	/* One screen: everything below the site header. */
	.sign {
		--controls: 12.25rem;
		--header: 4.8rem;
		height: calc(100svh - var(--header));
		min-height: 34rem;
	}

	.controls > p {
		height: 3rem;
	}
	.call {
		height: 5rem;
		font-size: 4rem;
		line-height: 5.15rem;
	}
	.tabs {
		height: 4.25rem;
	}

	summary {
		display: flex;
		align-items: center;
		justify-content: center;
		height: 4.25rem;
		padding-inline: 0.25rem;
		border-left: 2px solid var(--color-ink);
		background: #fff;
		color: var(--color-ink);
		font-family: var(--font-display);
		font-size: 0.9375rem;
		font-weight: 800;
		line-height: 1.1;
		text-align: center;
		cursor: pointer;
		list-style: none;
	}
	summary::-webkit-details-marker {
		display: none;
	}
	details:first-child summary {
		border-left: 0;
	}
	details[open] summary {
		background: var(--color-ink);
		color: var(--color-brand);
	}
	summary:focus-visible {
		outline: 3px solid var(--color-brand-deep);
		outline-offset: -3px;
	}

	/* An open panel covers the photo and leaves the motto, number and
	   buttons where they are. */
	.panel {
		position: absolute;
		inset: 0 0 var(--controls) 0;
		overflow-y: auto;
		padding: 1.5rem 1.25rem 2rem;
		background: #fff;
		color: var(--color-slate-800);
	}
	.panel :global(h2) {
		font-family: var(--font-display);
		font-size: 1.875rem;
		font-weight: 800;
		line-height: 1.1;
		color: var(--color-ink);
	}

	@media (min-width: 64rem) {
		.sign {
			--side: 27rem;
			--header: 6.05rem;
			min-height: 38rem;
		}
		.controls {
			width: var(--side);
		}
		.controls > p {
			height: auto;
		}
		.call {
			height: 7rem;
			font-size: 5.75rem;
			line-height: 7.2rem;
		}
		.panel {
			inset: 0 var(--side) 0 0;
			padding: 3rem;
		}
	}
</style>

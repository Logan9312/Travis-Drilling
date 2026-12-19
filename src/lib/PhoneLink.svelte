<script lang="ts">
	import { phone } from '$lib/site';

	// The phone number, set as a line of type rather than a button. Calling is the
	// one thing every page asks for, so this is the only style it comes in.
	let {
		size = 'header',
		tone = 'light',
		cue = 'line'
	}: {
		size?: 'header' | 'big';
		/** The large call block uses an outline on wide screens. */
		cue?: 'line' | 'plate';
		/** Colour of the ground it sits on. */
		tone?: 'light' | 'dark';
	} = $props();
</script>

<a href={phone.href} class="phone {size} {tone} {cue}" aria-label="Call {phone.display}">
	<svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
		<path
			d="M5.9 2.1c1.1-.5 1.8-.2 2.3.9l1.72 3.7c.33.82-.04 1.48-.74 2.09l-1.38 1.2c1.28 2.76 3.61 5.1 6.34 6.29l1.18-1.47c.59-.73 1.34-1 2.08-.65l3.72 1.72c1.01.46 1.22 1.27.87 2.23-.8 2.3-2.45 3.76-5.26 3.31C10 20.4 3.54 14.12 2.32 7.22 1.86 4.65 3.6 3 5.9 2.1Z"
		/>
	</svg>
	<span
		><span class="paren">(</span>{phone.areaCode}<span class="paren">)</span>
		{phone.localNumber}</span
	>
</a>

<style>
	.phone {
		display: flex;
		align-items: center;
		gap: 0.45em;
		width: fit-content;
		min-height: 44px;
		font: 600 clamp(1.3725rem, 1.95vw, 2.025rem) / 1.35 var(--font-label);
		white-space: nowrap;
		text-decoration: none;
		--accent: var(--color-brand-deep);
	}
	/* Oswald's parentheses extend below the digits. Centre them on the area code. */
	.paren {
		position: relative;
		bottom: 0.08em;
	}
	/* One continuous rule, independent of the raised parentheses. */
	.line > span {
		box-shadow: inset 0 -0.055em var(--accent);
	}
	.line:hover > span {
		box-shadow: inset 0 -0.1em var(--accent);
	}
	@media (min-width: 54.01rem) {
		.plate {
			padding: 0.12em 0.7em 0.14em;
			border: 0.07em solid currentColor;
			border-radius: 0.18em;
		}
		.plate:hover {
			background: #ffffff1f;
		}
	}
	.phone:focus-visible {
		outline: 3px solid var(--color-brand);
		outline-offset: 3px;
	}
	.big {
		font-size: clamp(2.0813rem, 3vw, 2.9812rem);
	}
	svg {
		width: 0.8em;
		height: 0.8em;
		color: var(--accent);
	}
	.dark {
		--accent: var(--color-brand);
	}

	@media (max-width: 54rem) {
		.big {
			gap: 0.33em;
			font-size: clamp(2.125rem, 10.5vw, 3rem);
		}
		.big:hover > span {
			box-shadow: inset 0 -0.055em currentColor;
		}
		.header {
			font-size: clamp(1.3rem, 5.9vw, 1.6rem);
		}
	}
</style>

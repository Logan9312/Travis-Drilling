<script lang="ts">
	// One line of lettering sized to fill the width of its column exactly.
	// `ratio` is the line's width in em for the face in use (measured once).
	let {
		text,
		ratio,
		tag = 'p',
		class: className = ''
	}: { text: string; ratio: number; tag?: string; class?: string } = $props();
</script>

<div class="fit">
	<svelte:element this={tag} class={className} style="font-size: {(99.2 / ratio).toFixed(2)}cqw">
		{text}
	</svelte:element>
</div>

<style>
	.fit {
		container-type: inline-size;
	}
	.fit > :global(*) {
		white-space: nowrap;
		line-height: 0.88;
		text-transform: uppercase;
	}
</style>

<script lang="ts">
	// The owner's motto, built the way the logo is built: a blue bar across the
	// top, heavy stacked capitals, and a blue bar running out from the last line.
	// Size comes from the font-size the caller sets; every measure here is in em.
	let { surface = 'light', class: className = '' }: { surface?: 'light' | 'dark'; class?: string } =
		$props();
</script>

<p
	class="font-display inline-grid leading-[0.94] font-black tracking-[-0.01em] uppercase {surface ===
	'dark'
		? 'text-white'
		: 'text-ink'} {className}"
>
	<span class="bg-brand mb-[0.24em] block h-[0.12em]" aria-hidden="true"></span>
	<span class="block">Eat Beef</span>
	<span class="block">Burn Diesel</span>
	<span class="flex items-center gap-[0.24em]">
		Drill
		<span class="bg-brand h-[0.12em] flex-1" aria-hidden="true"></span>
	</span>
</p>

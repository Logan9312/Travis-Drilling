<script lang="ts">
	// The owner's motto. It has its own lettering, separate from the site's
	// heading face, the way a motto on a tailgate or a crew shirt would.
	// TEMPORARY: three faces to choose from; keep one and delete the rest.
	const face = 'gothic' as 'gothic' | 'stencil' | 'slab';

	const faces = {
		gothic:
			"font-['League_Gothic'] text-[4.6rem] leading-[0.9] tracking-[0.01em] sm:text-[5.5rem] lg:text-[9.4vw]",
		stencil:
			"font-['Big_Shoulders_Stencil'] font-extrabold text-[3.3rem] leading-[0.9] sm:text-[4.75rem] lg:text-[8.1vw]",
		slab: "font-['Alfa_Slab_One'] text-[2.15rem] leading-[1.02] sm:text-[3rem] lg:text-[5.2vw]"
	};

	let { class: className = '' }: { class?: string } = $props();
</script>

<p class="text-white uppercase {faces[face]} {className}">
	<span class="block">Eat Beef</span>
	<span class="block">Burn Diesel</span>
	<span class="block">Drill</span>
</p>

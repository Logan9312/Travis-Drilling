<script lang="ts">
	import { location, navItems } from '$lib/site';
</script>

<!-- The last line of every page. -->
<footer>
	<p>
		&copy; {new Date().getFullYear()} Travis Drilling LTD. Locally owned and operated in {location}.
	</p>
	<nav aria-label="Footer">
		{#each navItems as item (item.href)}
			<a href={item.href}>{item.label}</a>
		{/each}
	</nav>
</footer>

<style>
	footer {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.25rem 2rem;
		padding: 0.9rem max(7%, calc((100% - 83.25rem) / 2));
		background: var(--color-ink);
		color: #c5ccd6;
		font: 0.9375rem/1.4 var(--font-sans);
	}
	nav {
		display: flex;
		flex-wrap: wrap;
		gap: 0 1.6rem;
	}
	a {
		display: flex;
		align-items: center;
		min-height: 44px;
		font: 500 0.875rem/1.35 var(--font-label);
		letter-spacing: 0.035em;
		text-transform: uppercase;
		text-underline-offset: 0.22em;
	}
	a:hover {
		color: white;
		text-decoration: underline;
	}
	a:focus-visible {
		outline: 3px solid var(--color-brand);
		outline-offset: 3px;
	}
	@media (max-width: 41rem) {
		footer {
			flex-direction: column-reverse;
			align-items: flex-start;
			padding-block: 0.6rem 1.1rem;
		}
	}
</style>

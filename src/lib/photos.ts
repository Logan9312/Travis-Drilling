// The site's photos, each saved as AVIF and WebP at a few widths, named
// <name>-<width>.<format>. Importing them through Vite gives every file a
// hashed name, so browsers can cache it for good and only fetch it once.

const files = import.meta.glob<string>('./img/home/*.{avif,webp}', {
	eager: true,
	query: '?url',
	import: 'default'
});

function srcset(name: string, format: 'avif' | 'webp') {
	const found = Object.entries(files)
		.map(([path, url]) => ({ url, match: path.match(/\/([a-z]+)-(\d+)\.(avif|webp)$/) }))
		.filter(({ match }) => match?.[1] === name && match[3] === format)
		.map(({ url, match }) => ({ url, width: Number(match![2]) }))
		.sort((a, b) => a.width - b.width);
	if (!found.length) throw new Error(`No ${format} files for photo "${name}"`);
	return found;
}

/** Sources for a `<picture>`: AVIF where the browser takes it, WebP otherwise. */
export function photo(name: string) {
	const list = (format: 'avif' | 'webp') =>
		srcset(name, format)
			.map(({ url, width }) => `${url} ${width}w`)
			.join(', ');
	return { avif: list('avif'), webp: list('webp'), src: srcset(name, 'webp').at(-1)!.url };
}

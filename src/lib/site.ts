// Single source for contact details and site navigation. The header, the slim
// bar, the last line of each page, and the pages themselves all read from here
// so they cannot drift apart.

const areaCode = '780';
const localNumber = '974-3184';

export const phone = {
	areaCode,
	localNumber,
	display: `(${areaCode}) ${localNumber}`,
	href: `tel:${areaCode}-${localNumber}`
};

export const email = 'travisdrillingltd@gmail.com';

export const location = 'Onoway, Alberta';

// In the order Home runs: what we do, who we are, where we work, how to reach
// us. Home owns the first three as sections; Contact is a page.
export const navItems = [
	{ href: '/#services', label: 'Services' },
	{ href: '/#about', label: 'About' },
	{ href: '/#area', label: 'Service area' },
	{ href: '/Contact', label: 'Contact' }
];

// Canonical page paths. Requests for any other casing (e.g. /contact) are
// redirected here in hooks.server.ts. Retired pages map to their new owner.
export const canonicalPaths: Record<string, string> = {
	'/contact': '/Contact',
	'/about': '/#about'
};

// The host serves a prebuilt page under any casing of its path (/contact shows
// Contact without a redirect), so the page itself reads its path through this.
export const canonicalPath = (pathname: string) =>
	canonicalPaths[pathname.toLowerCase()] ?? pathname;

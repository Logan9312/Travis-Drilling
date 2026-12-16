// Design experiments only. Every word a visitor reads comes from here, copied
// from the live site (src/routes/+page.svelte, Contact, Footer), so the three
// directions differ in design and never in what they say.
import { Drill, Wrench, Gauge, Droplets, Waves, Shovel } from 'lucide-svelte';

export const copy = {
	name: 'Travis Drilling LTD.',
	heroLead: 'Water well drilling and service for farms and homes around Onoway, Alberta.',
	heroLink: 'Our services',
	servicesTitle: 'What we do',
	servicesLead:
		'Drilling, servicing, and maintaining water wells for agricultural and residential properties.',
	areaTitle: 'Service area',
	areaLead: 'Based in Onoway. We work in these communities and nearby areas:',
	areaOutside: 'Outside these towns? We cover the surrounding area too.',
	aboutTitle: 'About Travis Drilling',
	aboutBody:
		'Travis Drilling is a locally owned and operated water well business based in Onoway, Alberta. We drill new wells and look after existing ones for farms and homes across the area.',
	estimateTitle: 'Get an estimate',
	estimateLead: 'Need a well drilled, a pump repaired, or your water tested? Give us a call.',
	orEmail: 'Or email',
	contactTitle: 'Contact us',
	contactLead:
		'Call or email about a well, a pump, or anything else. Based in Onoway, serving the surrounding area.',
	townsLink: 'Towns we serve',
	footerLine: 'Locally owned and operated in Onoway, Alberta.'
};

export const services = [
	{
		icon: Drill,
		title: 'Water Well Drilling',
		description: 'New water wells drilled for agricultural and residential properties.'
	},
	{
		icon: Wrench,
		title: 'Servicing & Repair',
		description: 'Service and repair on existing wells, with a range of replacement parts on hand.'
	},
	{
		icon: Gauge,
		title: 'Pump Installation & Repair',
		description: 'Supply, installation, and repair of well pumps.'
	},
	{
		icon: Droplets,
		title: 'Water & Well Testing',
		description: 'Testing to check your well water and flow.'
	},
	{
		icon: Waves,
		title: 'Abandonment & Shocking',
		description:
			'Decommissioning of unproductive wells, plus shocking and disinfection to keep a well healthy.'
	},
	{
		icon: Shovel,
		title: 'Backhoe & Trenching',
		description: 'Trenching and the installation or repair of underground water lines.'
	}
];

// Home base first, then alphabetical so visitors can find their town.
export const serviceArea = [
	'Onoway',
	'Alberta Beach',
	'Barrhead',
	'Cherhill',
	'Darwell',
	'Glenevis',
	'Gunn',
	'Lac Ste. Anne',
	'Mayerthorpe',
	'Morinville',
	'Rochfort Bridge',
	'Sangudo',
	'Spruce Grove',
	'Stony Plain',
	'Westlock'
];

// Same four destinations as the live nav, pointed at one direction's own pages.
export function navFor(base: string) {
	return [
		{ href: `${base}#services`, label: 'Services' },
		{ href: `${base}#area`, label: 'Service area' },
		{ href: `${base}#about`, label: 'About' },
		{ href: `${base}/contact`, label: 'Contact' }
	];
}

export const variants = [
	{
		href: '/lab/signboard',
		letter: 'A',
		name: 'Signboard',
		summary:
			'White and typographic, built out of the logo: its heavy black lettering and blue bars at full page width. Photos are shown whole as plates, the towns are set as one big line of type, and the phone number is the largest thing on the page.'
	},
	{
		href: '/lab/daylight',
		letter: 'B',
		name: 'Daylight',
		summary:
			'Dark and photo-led. The five photos run in order of the light, from the frosty sunrise to the sunset, each filling the screen while the words sit on solid black beside them. On a phone the call button is pinned to the bottom of the screen.'
	},
	{
		href: '/lab/well',
		letter: 'C',
		name: 'Well',
		summary:
			'The page is a well. The rig stands on the surface at the top, a drill string runs down from its mast through every section as you scroll, and it reaches water at the bottom, where the phone number is.'
	}
];

// Design experiments only. Copied from the Home page (src/routes/+page.svelte)
// so the variants can be deleted without touching it.
import { Drill, Wrench, Gauge, Droplets, Waves, Shovel } from 'lucide-svelte';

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

export const variants = [
	{
		href: '/lab/a',
		letter: 'A',
		name: 'Landscape',
		summary:
			'Same page structure as today. The hilltop drone photo fills the hero with the text anchored at the bottom over the grass, the treeline photo replaces the pit photo in About, and the sunset sits behind "Get an estimate".'
	},
	{
		href: '/lab/b',
		letter: 'B',
		name: 'Split',
		summary:
			'No text on photos. Words sit on solid black or white and each photo is shown plain beside them: the lettered truck next to the name, the crew next to the services, the hilltop as a full-width band, the sunset beside the phone number.'
	},
	{
		href: '/lab/c',
		letter: 'C',
		name: 'Album',
		summary:
			'The frost sunrise as the hero, with the name up in the sky and the call button down on the snow so the trucks stay clear. About becomes a four-photo block of the rig, trucks, and crew.'
	}
];

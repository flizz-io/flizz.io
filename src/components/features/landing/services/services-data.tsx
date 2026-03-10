import React, { JSX } from 'react';

export type ServiceType = {
	id: string;
	title: string;
	description: string;
	tags: string[];
	gradient: string;
	icon: JSX.Element;
};

export const servicesData: ServiceType[] = [
	{
		id: 'custom-software',
		title: 'Custom Software Development',
		description:
			'Need software that fits exactly how you work? No compromises, no templates. We build custom web applications tailored to your unique requirements and workflows.',
		tags: [
			'Functional MVPs (4-8 weeks)',
			'SaaS Development',
			'Robust API Development',
			'Legacy Modernization',
			'Progressive Web Apps',
			'Interactive Prototyping'
		],
		gradient: 'from-blue-500 to-indigo-600',
		icon: (
			<svg
				width="48"
				height="48"
				viewBox="0 0 24 24"
				fill="none"
				stroke="white"
				strokeWidth="1.5"
				strokeLinecap="round"
				strokeLinejoin="round"
			>
				<polyline points="16 18 22 12 16 6"></polyline>
				<polyline points="8 6 2 12 8 18"></polyline>
			</svg>
		)
	},
	{
		id: 'ai-automation',
		title: 'AI & Automation Solutions',
		description:
			'Want to leverage AI beyond the hype? Practical AI integration that delivers measurable value. Custom solutions trained on your data, embedded in your workflows.',
		tags: [
			'Intelligent Automation',
			'Predictive Machine Learning',
			'Custom AI Chatbots',
			'AI-Powered Search',
			'Data Processing bots'
		],
		gradient: 'from-emerald-400 to-teal-500',
		icon: (
			<svg
				width="48"
				height="48"
				viewBox="0 0 24 24"
				fill="none"
				stroke="white"
				strokeWidth="1.5"
				strokeLinecap="round"
				strokeLinejoin="round"
			>
				<path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
			</svg>
		)
	},
	{
		id: 'ecommerce',
		title: 'E-commerce Solutions',
		description:
			'Want a store that actually sells? E-commerce sites built for conversion. Fast performance, intuitive design, checkout flows optimized to reduce cart abandonment.',
		tags: [
			'Conversion Optimization',
			'Custom Shopify Apps',
			'Complex Payments & Billing',
			'Centralized Order Management',
			'Unified PIM Integration',
			'E-commerce Analytics'
		],
		gradient: 'from-orange-400 to-rose-500',
		icon: (
			<svg
				width="48"
				height="48"
				viewBox="0 0 24 24"
				fill="none"
				stroke="white"
				strokeWidth="1.5"
				strokeLinecap="round"
				strokeLinejoin="round"
			>
				<circle
					cx="9"
					cy="21"
					r="1"
				></circle>
				<circle
					cx="20"
					cy="21"
					r="1"
				></circle>
				<path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
			</svg>
		)
	},
	{
		id: 'mobile',
		title: 'Mobile Solutions',
		description:
			'Need a true native mobile experience? iOS and Android apps built with native technologies. Optimal performance, platform-specific features, app store ready.',
		tags: [
			'Native iOS Development',
			'Native Android Development',
			'Interactive Prototypes',
			'Usability Testing',
			'App Modernization'
		],
		gradient: 'from-purple-500 to-fuchsia-600',
		icon: (
			<svg
				width="48"
				height="48"
				viewBox="0 0 24 24"
				fill="none"
				stroke="white"
				strokeWidth="1.5"
				strokeLinecap="round"
				strokeLinejoin="round"
			>
				<rect
					x="5"
					y="2"
					width="14"
					height="20"
					rx="2"
					ry="2"
				></rect>
				<line
					x1="12"
					y1="18"
					x2="12.01"
					y2="18"
				></line>
			</svg>
		)
	}
];

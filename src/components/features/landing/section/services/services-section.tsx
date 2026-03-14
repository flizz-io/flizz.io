'use client';

import { useRef, JSX } from 'react';
import { useScroll } from 'motion/react';
import { ServiceCard } from './service-card';

export type ServiceType = {
	id: string;
	title: string;
	description: string;
	tags: string[];
	gradient: string;
	icon: JSX.Element;
};

const servicesData: ServiceType[] = [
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

export function ServicesSection() {
	const containerRef = useRef<HTMLDivElement>(null);
	const { scrollYProgress } = useScroll({
		target: containerRef,
		offset: ['start start', 'end end']
	});

	return (
		<section
			ref={containerRef}
			className="relative w-full py-32"
		>
			<div className="mx-auto max-w-7xl px-4 md:px-8">
				{/* Section Header */}
				<div className="mx-auto mb-24 flex max-w-3xl flex-col items-center justify-center text-center">
					<div className="mb-6 inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-1.5 shadow-sm">
						<svg
							width="14"
							height="14"
							viewBox="0 0 24 24"
							fill="none"
							stroke="#6b7280"
							strokeWidth="2"
							strokeLinecap="round"
							strokeLinejoin="round"
						>
							<polygon points="12 2 2 7 12 12 22 7 12 2" />
							<polyline points="2 17 12 22 22 17" />
							<polyline points="2 12 12 17 22 12" />
						</svg>
						<span className="text-sm font-medium text-gray-700">
							Capabilities
						</span>
					</div>
					<h2 className="mb-6 text-4xl font-semibold tracking-tight text-gray-900 md:text-5xl">
						End-to-End Solutions
					</h2>
					<p className="text-lg text-gray-600">
						From validating core concepts to scaling complex
						architectures, we provide the full spectrum of software
						expertise.
					</p>
				</div>

				{/* Sticky Cards Container */}
				<div className="relative flex flex-col items-center">
					{servicesData.map((service, index) => (
						<ServiceCard
							key={service.id}
							service={service}
							index={index}
							progress={scrollYProgress}
							total={servicesData.length}
						/>
					))}
				</div>

				{/* Empty spacer so the last card has room to scroll */}
				{/* <div className="h-[20vh]"></div> */}
			</div>
		</section>
	);
}

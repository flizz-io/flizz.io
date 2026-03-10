'use client';

import { useRef } from 'react';
import { useScroll } from 'motion/react';

import { servicesData } from './services-data';
import { ServiceCard } from './service-card-2.0';

export default function ServicesSection() {
	const containerRef = useRef<HTMLDivElement>(null);
	const { scrollYProgress } = useScroll({
		target: containerRef,
		offset: ['start start', 'end end']
	});

	return (
		<section
			ref={containerRef}
			className="relative w-full bg-[#f8f9fa] py-32"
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
				<div className="h-[20vh]"></div>
			</div>
		</section>
	);
}

import { motion, MotionValue, useTransform } from 'motion/react';

import { Card, CardContent } from '@/components/ui/card';

import { ServiceType } from './services-section';
import Link from 'next/link';

export const ServiceCard = ({
	service,
	index,
	progress,
	total
}: {
	service: ServiceType;
	index: number;
	progress: MotionValue<number>;
	total: number;
}) => {
	// Calculate when this card should start scaling down
	// It starts scaling when the container's progress reaches the card's relative position
	const range = [index * (1 / total), 1];

	// The target scale depends on the index, so cards further down the stack are smaller
	const targetScale = 1 - (total - index) * 0.05;

	// Map the scroll progress to the scale
	const scale = useTransform(progress, range, [1, targetScale]);

	return (
		<motion.div
			className="sticky"
			style={{
				top: `calc(120px + ${index * 30}px)`,
				zIndex: index,
				marginBottom: '40px',
				scale
			}}
		>
			<Link href={'/service'}>
				<Card className="shadow-xl/5">
					<CardContent className="flex w-full max-w-5xl flex-col items-center gap-8 p-6 md:flex-row md:gap-16 md:p-10">
						{/* Left Image / Graphic Side */}
						<div
							className={`h-64 w-full rounded-2xl bg-linear-to-br md:h-[400px] md:w-[45%] ${service.gradient} relative flex shrink-0 items-center justify-center overflow-hidden`}
						>
							{/* Decorative abstract elements */}
							<div className="absolute top-0 right-0 h-64 w-64 translate-x-1/2 -translate-y-1/2 rounded-full bg-white/10 blur-3xl"></div>
							<div className="absolute bottom-0 left-0 h-48 w-48 -translate-x-1/4 translate-y-1/2 rounded-full bg-black/10 blur-2xl"></div>
							<div className="relative z-10 flex h-24 w-24 items-center justify-center rounded-2xl border border-white/30 bg-white/20 shadow-2xl backdrop-blur-md">
								{service.icon}
							</div>
						</div>

						{/* Right Content Side */}
						<div className="flex w-full flex-col md:w-[55%]">
							<h3 className="mb-4 text-3xl font-semibold tracking-tight text-gray-900 md:text-4xl">
								{service.title}
							</h3>
							<p className="mb-8 text-lg leading-relaxed text-gray-600">
								{service.description}
							</p>

							{/* Tags/Pills Grid like the user mockup */}
							<div className="flex flex-wrap gap-3">
								{service.tags.map(
									(tag: string, tagIndex: number) => (
										<div
											key={tagIndex}
											className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-gray-50 px-4 py-2"
										>
											<div className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-orange-500 text-white">
												<svg
													width="10"
													height="10"
													viewBox="0 0 24 24"
													fill="none"
													stroke="currentColor"
													strokeWidth="3"
													strokeLinecap="round"
													strokeLinejoin="round"
												>
													<polyline points="20 6 9 17 4 12"></polyline>
												</svg>
											</div>
											<span className="text-sm font-medium text-gray-800">
												{tag}
											</span>
										</div>
									)
								)}
							</div>
						</div>
					</CardContent>
				</Card>
			</Link>
		</motion.div>
	);
};

'use client';

import { servicesData } from './services-data';

export default function ServicesSection() {
	return (
		<section className="w-full bg-[#f8f9fa] py-32 relative">
			<div className="max-w-7xl mx-auto px-4 md:px-8">
				{/* Section Header */}
				<div className="flex flex-col items-center justify-center text-center mb-24 max-w-3xl mx-auto">
					<div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-gray-200 shadow-sm mb-6">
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
					<h2 className="text-4xl md:text-5xl font-semibold text-gray-900 tracking-tight mb-6">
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
						<div
							key={service.id}
							className="sticky w-full max-w-5xl bg-white rounded-3xl p-6 md:p-10 shadow-[0_8px_40px_-15px_rgba(0,0,0,0.08)] border border-gray-100 flex flex-col md:flex-row gap-8 md:gap-16 items-center"
							// We map the top position dynamically so they stack neatly as you scroll
							style={{
								top: `calc(120px + ${index * 30}px)`,
								zIndex: index,
								marginBottom: '40px'
							}}
						>
							{/* Left Image / Graphic Side */}
							<div
								className={`w-full md:w-[45%] h-64 md:h-[400px] rounded-2xl bg-linear-to-br ${service.gradient} flex items-center justify-center relative overflow-hidden shrink-0`}
							>
								{/* Decorative abstract elements */}
								<div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
								<div className="absolute bottom-0 left-0 w-48 h-48 bg-black/10 rounded-full blur-2xl translate-y-1/2 -translate-x-1/4"></div>
								<div className="relative z-10 w-24 h-24 bg-white/20 backdrop-blur-md rounded-2xl border border-white/30 flex items-center justify-center shadow-2xl">
									{service.icon}
								</div>
							</div>

							{/* Right Content Side */}
							<div className="w-full md:w-[55%] flex flex-col">
								<h3 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-4 tracking-tight">
									{service.title}
								</h3>
								<p className="text-gray-600 text-lg leading-relaxed mb-8">
									{service.description}
								</p>

								{/* Tags/Pills Grid like the user mockup */}
								<div className="flex flex-wrap gap-3">
									{service.tags.map((tag, tagIndex) => (
										<div
											key={tagIndex}
											className="inline-flex items-center gap-2 px-4 py-2 bg-gray-50 border border-gray-200 rounded-full"
										>
											<div className="w-4 h-4 rounded-full bg-orange-500 text-white flex items-center justify-center shrink-0">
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
									))}
								</div>
							</div>
						</div>
					))}
				</div>

				{/* Empty spacer so the last card has room to scroll */}
				<div className="h-[20vh]"></div>
			</div>
		</section>
	);
}

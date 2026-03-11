'use client';

import { useState } from 'react';

import PricingCard from './pricing-card';
import { pricingData } from './pricing-data';

export default function PricingSection() {
	const [isYearly, setIsYearly] = useState(false);

	return (
		<section className="w-full bg-[#fafafa] py-24">
			<div className="flizz-container mx-auto">
				{/* Header Section */}
				<div className="mb-16 flex flex-col items-center text-center">
					<h2 className="mb-4 text-4xl font-medium tracking-tight text-gray-800 md:text-[52px]">
						Flexible Plans for Every Team
					</h2>

					<p className="mb-12 max-w-2xl text-lg text-gray-500">
						We offer pricing that fits your workflow and goals.
					</p>

					{/* Toggle */}
					<div className="flex items-center gap-4">
						<div className="relative flex items-center rounded-full border border-gray-200 bg-white p-1 shadow-sm">
							<div
								className={`absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] rounded-full bg-[#2563eb] transition-transform duration-300 ease-in-out ${
									isYearly
										? 'translate-x-[108%]'
										: 'translate-x-0'
								}`}
							/>

							<button
								onClick={() => setIsYearly(false)}
								className={`relative z-10 w-24 rounded-full px-6 py-2 text-sm font-medium transition-colors ${
									!isYearly
										? 'text-white'
										: 'text-gray-600 hover:text-gray-900'
								}`}
							>
								Monthly
							</button>

							<button
								onClick={() => setIsYearly(true)}
								className={`relative z-10 w-24 rounded-full px-6 py-2 text-sm font-medium transition-colors ${
									isYearly
										? 'text-white'
										: 'text-gray-600 hover:text-gray-900'
								}`}
							>
								Yearly
							</button>
						</div>

						<span className="text-sm font-medium text-gray-500">
							(Save 25%)
						</span>
					</div>
				</div>

				{/* Cards Grid */}
				<div className="grid grid-cols-1 gap-6 md:grid-cols-3">
					{pricingData.map((plan) => (
						<PricingCard
							key={plan.id}
							name={plan.name}
							monthlyPrice={plan.monthlyPrice}
							yearlyPrice={plan.yearlyPrice}
							description={plan.description}
							features={plan.features}
							isPopular={plan.isPopular}
							isYearly={isYearly}
						/>
					))}
				</div>
			</div>
		</section>
	);
}

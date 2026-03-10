'use client';

import { useState } from 'react';

import PricingCard from './pricing-card';
import { pricingData } from './pricing-data';

export default function PricingSection() {
	const [isYearly, setIsYearly] = useState(false);

	return (
		<section className="w-full py-24 bg-[#fafafa] ">
			<div className="flizz-container mx-auto ">
				{/* Header Section */}
				<div className="flex flex-col items-center text-center mb-16">
					<h2 className="text-4xl md:text-[52px] font-medium text-gray-800 tracking-tight mb-4">
						Flexible Plans for Every Team
					</h2>

					<p className="text-lg text-gray-500 max-w-2xl mb-12">
						We offer pricing that fits your workflow and goals.
					</p>

					{/* Toggle */}
					<div className="flex items-center gap-4">
						<div className="relative flex items-center bg-white rounded-full p-1 border border-gray-200 shadow-sm">
							<div
								className={`absolute left-1 top-1 bottom-1 w-[calc(50%-4px)] bg-[#2563eb] rounded-full transition-transform duration-300 ease-in-out ${
									isYearly
										? 'translate-x-[108%]'
										: 'translate-x-0'
								}`}
							/>

							<button
								onClick={() => setIsYearly(false)}
								className={`relative z-10 px-6 py-2 text-sm font-medium rounded-full transition-colors w-24 ${
									!isYearly
										? 'text-white'
										: 'text-gray-600 hover:text-gray-900'
								}`}
							>
								Monthly
							</button>

							<button
								onClick={() => setIsYearly(true)}
								className={`relative z-10 px-6 py-2 text-sm font-medium rounded-full transition-colors w-24 ${
									isYearly
										? 'text-white'
										: 'text-gray-600 hover:text-gray-900'
								}`}
							>
								Yearly
							</button>
						</div>

						<span className="text-sm text-gray-500 font-medium">
							(Save 25%)
						</span>
					</div>
				</div>

				{/* Cards Grid */}
				<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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

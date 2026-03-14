'use client';

import { useState } from 'react';

import { PricingCard } from './pricing-card';

export function PricingSection() {
	const pricingData = [
		{
			id: 'starter',
			name: 'Starter',
			monthlyPrice: 499,
			yearlyPrice: 374, // 25% off roughly
			description:
				'Perfect for small teams looking to automate basic tasks.',
			features: [
				'2 Custom Workflows',
				'Up to 3 Integrations',
				'Email Support',
				'Basic Dashboard Access',
				'1 Revision Round',
				'Pause or cancel anytime'
			],
			isPopular: false
		},
		{
			id: 'growth',
			name: 'Growth',
			monthlyPrice: 1200,
			yearlyPrice: 900,
			description:
				'Ideal for growing businesses ready to automate key operations.',
			features: [
				'5-7 Custom Workflows',
				'Up to 8 Integrations',
				'Priority Email & Chat Support',
				'Advanced Analytics Dashboard',
				'Monthly Optimization',
				'Pause or cancel anytime'
			],
			isPopular: true
		},
		{
			id: 'enterprise',
			name: 'Enterprise',
			monthlyPrice: 2000,
			yearlyPrice: 1500,
			description:
				'Tailored solutions for companies with complex high-volume needs.',
			features: [
				'Unlimited Workflows',
				'Custom API Integration',
				'Dedicated Account Manager',
				'Onboarding & Team Training',
				'Real-Time Monitoring & Support',
				'Pause or cancel anytime'
			],
			isPopular: false
		}
	];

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

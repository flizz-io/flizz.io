'use client';

export interface PricingCardProps {
	name: string;
	monthlyPrice: number;
	yearlyPrice: number;
	description: string;
	features: string[];
	isPopular?: boolean;
	isYearly: boolean;
}

export function PricingCard({
	name,
	monthlyPrice,
	yearlyPrice,
	description,
	features,
	isPopular = false,
	isYearly
}: PricingCardProps) {
	const price = isYearly ? yearlyPrice : monthlyPrice;

	return (
		<div className="relative flex h-full w-full flex-col overflow-hidden rounded-[32px] border border-gray-100/80 bg-white p-2.5 shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-all duration-300 hover:shadow-[0_8px_40px_rgb(0,0,0,0.08)]">
			{/* Top Section */}
			<div className="mb-8 rounded-[24px] border border-gray-100/80 p-6">
				<div className="mb-6 flex items-center justify-between">
					<h3 className="text-[17px] tracking-tight text-gray-800">
						{name}
					</h3>
					{isPopular && (
						<span className="rounded-full bg-[#f0f5ff] px-3 py-1.5 text-[13px] font-medium text-blue-600">
							Most popular
						</span>
					)}
				</div>

				<div className="mb-5 flex items-baseline gap-1.5">
					<span className="text-[40px] font-normal tracking-tight text-gray-900">
						${price}
					</span>
					<span className="text-[14px] text-gray-500">/month</span>
				</div>

				<p className="mb-0 h-12 text-[15px] leading-relaxed text-gray-500">
					{description}
				</p>
			</div>

			{/* Bottom Section */}
			<div className="flex flex-1 flex-col justify-between px-6 pb-6">
				<div>
					<h4 className="mb-5 text-[14px] text-gray-700">
						What&apos;s included:
					</h4>
					<ul className="flex flex-col gap-4">
						{features.map((feature, index) => (
							<li
								key={index}
								className="flex items-start gap-3 text-[14.5px] text-gray-600"
							>
								<svg
									className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[#5b8def]"
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									strokeWidth="1.5"
									strokeLinecap="round"
									strokeLinejoin="round"
								>
									<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
									<polyline points="22 4 12 14.01 9 11.01"></polyline>
								</svg>
								<span className="leading-snug">{feature}</span>
							</li>
						))}
					</ul>
				</div>

				<button className="mt-10 w-full rounded-full bg-[#2563eb] py-3.5 text-[15px] font-medium text-white transition-colors hover:bg-blue-600">
					Get started
				</button>
			</div>
		</div>
	);
}

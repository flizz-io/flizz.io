export default function BenefitsSection() {
	const benefits = [
		{
			title: 'Generate ROI, not just features',
			desc: 'every function built with business impact in mind — revenue, efficiency, or competitive advantage',
			icon: (
				<path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
			)
		},
		{
			title: 'Turn data into decisions',
			desc: "dashboards and analytics that show what's working and what needs attention",
			icon: <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
		},
		{
			title: 'Reduce risk through transparency',
			desc: 'clear ownership, documented code, industry-standard tools—never held hostage by complexity',
			icon: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
		},
		{
			title: 'Build competitive moats',
			desc: "custom capabilities and experiences competitors can't replicate with off-the-shelf tools",
			icon: <polyline points="2 12 12 17 22 12"></polyline>
		},
		{
			title: 'Support your entire growth journey',
			desc: 'from validating concepts to scaling operations, technology that grows with you',
			icon: (
				<polyline points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polyline>
			)
		},
		{
			title: 'Win customers through experience',
			desc: 'interfaces that delight, workflows that convert, interactions that build loyalty',
			icon: (
				<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
			)
		}
	];

	return (
		<section className="w-full py-24 bg-gray-900 text-white relative overflow-hidden">
			{/* Decorative grid pattern background */}
			<div
				className="absolute inset-0 z-0 opacity-[0.03]"
				style={{
					backgroundImage:
						'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
					backgroundSize: '32px 32px'
				}}
			></div>

			<div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
				<div className="flex flex-col mb-16 max-w-2xl">
					<h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-white mb-6 leading-tight">
						We Create Solutions That{' '}
						<span className="text-blue-400">Actually Work.</span>
					</h2>
					<p className="text-gray-400 text-lg">
						We focus on the outcomes that define the success of your
						business.
					</p>
				</div>

				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-x-12 md:gap-y-16 mt-8">
					{benefits.map((b, i) => (
						<div
							key={i}
							className="flex flex-col gap-4 group"
						>
							<div className="w-12 h-12 rounded-xl bg-gray-800 border border-gray-700 flex items-center justify-center text-blue-400 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-500 transition-colors">
								<svg
									width="24"
									height="24"
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									strokeWidth="2"
									strokeLinecap="round"
									strokeLinejoin="round"
								>
									{b.icon}
								</svg>
							</div>
							<div>
								<h3 className="text-xl font-medium text-white mb-2">
									{b.title}
								</h3>
								<p className="text-gray-400 text-sm md:text-base leading-relaxed">
									{b.desc}
								</p>
							</div>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}

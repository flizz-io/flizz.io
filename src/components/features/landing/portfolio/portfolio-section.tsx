export default function PortfolioSection() {
	return (
		<section className="w-full bg-white py-24">
			<div className="flizz-container mx-auto flex flex-col items-center text-center">
				<span className="mb-4 text-sm font-bold tracking-wider text-blue-600 uppercase">
					Portfolio
				</span>
				<h2 className="mb-16 text-3xl font-semibold tracking-tight text-gray-900 md:text-5xl">
					Real Projects, Real Impact
				</h2>

				{/* Empty placeholder boxes for future case studies */}
				<div className="grid w-full grid-cols-1 gap-6 opacity-60 md:grid-cols-2 lg:grid-cols-3">
					<div className="flex h-64 w-full items-center justify-center rounded-2xl border border-dashed border-gray-200 bg-gray-100">
						<span className="font-medium text-gray-400">
							Case Study Coming Soon
						</span>
					</div>
					<div className="flex h-64 w-full items-center justify-center rounded-2xl border border-dashed border-gray-200 bg-gray-100">
						<span className="font-medium text-gray-400">
							Case Study Coming Soon
						</span>
					</div>
					<div className="flex hidden h-64 w-full items-center justify-center rounded-2xl border border-dashed border-gray-200 bg-gray-100 lg:flex">
						<span className="font-medium text-gray-400">
							Case Study Coming Soon
						</span>
					</div>
				</div>
			</div>
		</section>
	);
}

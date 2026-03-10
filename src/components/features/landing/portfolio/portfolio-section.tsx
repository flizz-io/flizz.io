export default function PortfolioSection() {
	return (
		<section className="w-full py-24 bg-white">
			<div className="max-w-7xl mx-auto px-4 md:px-8 text-center flex flex-col items-center">
				<span className="text-sm font-bold tracking-wider text-blue-600 uppercase mb-4">
					Portfolio
				</span>
				<h2 className="text-3xl md:text-5xl font-semibold text-gray-900 tracking-tight mb-8">
					Real Projects, Real Impact
				</h2>

				{/* Empty placeholder boxes for future case studies */}
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full opacity-60">
					<div className="w-full h-64 bg-gray-100 rounded-2xl flex items-center justify-center border border-gray-200 border-dashed">
						<span className="text-gray-400 font-medium">
							Case Study Coming Soon
						</span>
					</div>
					<div className="w-full h-64 bg-gray-100 rounded-2xl flex items-center justify-center border border-gray-200 border-dashed">
						<span className="text-gray-400 font-medium">
							Case Study Coming Soon
						</span>
					</div>
					<div className="w-full h-64 bg-gray-100 rounded-2xl flex items-center justify-center border border-gray-200 border-dashed hidden lg:flex">
						<span className="text-gray-400 font-medium">
							Case Study Coming Soon
						</span>
					</div>
				</div>
			</div>
		</section>
	);
}

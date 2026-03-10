export default function ProblemSection() {
	return (
		<section className="w-full py-24 bg-white border-b border-gray-100">
			<div className="flizz-container mx-auto ">
				{/* Section Header */}
				<div className="flex flex-col items-center text-center mb-16 max-w-3xl mx-auto">
					<span className="text-sm font-bold tracking-wider text-red-500 uppercase mb-4">
						The Problem
					</span>
					<h2 className="text-3xl md:text-5xl font-semibold text-gray-900 tracking-tight mb-6 leading-tight">
						Is This How You&apos;re Building Your Digital Solutions?
					</h2>
					<p className="text-lg text-gray-600">
						Most businesses face the same frustrating choices when
						building software.
					</p>
				</div>

				{/* 3 Columns Pain Points */}
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
					{/* Card 1 */}
					<div className="bg-gray-50 rounded-2xl p-8 border border-gray-100 hover:border-gray-200 transition-colors">
						<div className="w-12 h-12 bg-white rounded-xl shadow-sm border border-gray-100 flex items-center justify-center mb-6">
							<svg
								width="24"
								height="24"
								viewBox="0 0 24 24"
								fill="none"
								stroke="#ef4444"
								strokeWidth="2"
								strokeLinecap="round"
								strokeLinejoin="round"
							>
								<rect
									x="3"
									y="3"
									width="18"
									height="18"
									rx="2"
									ry="2"
								></rect>
								<line
									x1="9"
									y1="3"
									x2="9"
									y2="21"
								></line>
							</svg>
						</div>
						<h3 className="text-xl font-semibold text-gray-900 mb-3">
							Generic off-the-shelf tools that don&apos;t fit
						</h3>
						<p className="text-gray-600 leading-relaxed text-[15px]">
							You&apos;re forcing your unique processes into rigid
							templates. Manual workarounds everywhere. Features
							you pay for but never use. Missing the exact
							capabilities you actually need.
						</p>
					</div>

					{/* Card 2 */}
					<div className="bg-gray-50 rounded-2xl p-8 border border-gray-100 hover:border-gray-200 transition-colors">
						<div className="w-12 h-12 bg-white rounded-xl shadow-sm border border-gray-100 flex items-center justify-center mb-6">
							<svg
								width="24"
								height="24"
								viewBox="0 0 24 24"
								fill="none"
								stroke="#ef4444"
								strokeWidth="2"
								strokeLinecap="round"
								strokeLinejoin="round"
							>
								<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
								<circle
									cx="9"
									cy="7"
									r="4"
								></circle>
								<path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
								<path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
							</svg>
						</div>
						<h3 className="text-xl font-semibold text-gray-900 mb-3">
							Unreliable freelancers and scattered contractors
						</h3>
						<p className="text-gray-600 leading-relaxed text-[15px]">
							No one owns the full picture. Communication breaks
							down between specialists. Code quality is
							inconsistent. You&apos;re spending more time
							managing than building.
						</p>
					</div>

					{/* Card 3 */}
					<div className="bg-gray-50 rounded-2xl p-8 border border-gray-100 hover:border-gray-200 transition-colors">
						<div className="w-12 h-12 bg-white rounded-xl shadow-sm border border-gray-100 flex items-center justify-center mb-6">
							<svg
								width="24"
								height="24"
								viewBox="0 0 24 24"
								fill="none"
								stroke="#ef4444"
								strokeWidth="2"
								strokeLinecap="round"
								strokeLinejoin="round"
							>
								<circle
									cx="12"
									cy="12"
									r="10"
								></circle>
								<polyline points="12 6 12 12 16 14"></polyline>
							</svg>
						</div>
						<h3 className="text-xl font-semibold text-gray-900 mb-3">
							Slow-moving agencies or internal teams
						</h3>
						<p className="text-gray-600 leading-relaxed text-[15px]">
							Months of meetings. Endless scope discussions. By
							the time something ships, requirements have changed.
							Technical debt piles up because &quot;we&apos;ll fix
							it later.&quot;
						</p>
					</div>
				</div>

				{/* The Real Cost Banner */}
				<div className="bg-red-50 border border-red-100 rounded-2xl p-8 md:p-10 text-center max-w-5xl mx-auto flex flex-col items-center">
					<div className="w-12 h-12 bg-red-100 text-red-600 rounded-full flex items-center justify-center mb-4">
						<svg
							width="24"
							height="24"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							strokeWidth="2.5"
							strokeLinecap="round"
							strokeLinejoin="round"
						>
							<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
							<line
								x1="12"
								y1="9"
								x2="12"
								y2="13"
							></line>
							<line
								x1="12"
								y1="17"
								x2="12.01"
								y2="17"
							></line>
						</svg>
					</div>
					<h3 className="text-2xl font-bold text-gray-900 mb-4">
						The Real Cost
					</h3>
					<p className="text-lg text-gray-700 leading-relaxed max-w-3xl">
						Technology that holds you back instead of moving you
						forward. Competitive advantages you can&apos;t capture.
						Growth opportunities you can&apos;t pursue. Teams
						frustrated by tools that make work harder, not easier.
					</p>
				</div>
			</div>
		</section>
	);
}

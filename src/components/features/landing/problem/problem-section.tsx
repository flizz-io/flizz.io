export default function ProblemSection() {
	return (
		<section className="w-full py-24">
			<div className="flizz-container mx-auto">
				{/* Section Header */}
				<div className="mx-auto mb-16 flex max-w-3xl flex-col items-center text-center">
					<span className="mb-4 text-sm font-bold tracking-wider text-red-500 uppercase">
						The Problem
					</span>
					<h2 className="mb-6 text-3xl leading-tight font-semibold tracking-tight text-gray-900 md:text-5xl">
						Is This How You&apos;re Building Your Digital Solutions?
					</h2>
					<p className="text-lg text-gray-600">
						Most businesses face the same frustrating choices when
						building software.
					</p>
				</div>

				{/* 3 Columns Pain Points */}
				<div className="mb-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
					{/* Card 1 */}
					<div className="rounded-2xl border border-gray-100 bg-gray-50 p-8 transition-colors hover:border-gray-200">
						<div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl border border-gray-100 bg-white shadow-sm">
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
						<h3 className="mb-3 text-xl font-semibold text-gray-900">
							Generic off-the-shelf tools that don&apos;t fit
						</h3>
						<p className="text-[15px] leading-relaxed text-gray-600">
							You&apos;re forcing your unique processes into rigid
							templates. Manual workarounds everywhere. Features
							you pay for but never use. Missing the exact
							capabilities you actually need.
						</p>
					</div>

					{/* Card 2 */}
					<div className="rounded-2xl border border-gray-100 bg-gray-50 p-8 transition-colors hover:border-gray-200">
						<div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl border border-gray-100 bg-white shadow-sm">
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
						<h3 className="mb-3 text-xl font-semibold text-gray-900">
							Unreliable freelancers and scattered contractors
						</h3>
						<p className="text-[15px] leading-relaxed text-gray-600">
							No one owns the full picture. Communication breaks
							down between specialists. Code quality is
							inconsistent. You&apos;re spending more time
							managing than building.
						</p>
					</div>

					{/* Card 3 */}
					<div className="rounded-2xl border border-gray-100 bg-gray-50 p-8 transition-colors hover:border-gray-200">
						<div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl border border-gray-100 bg-white shadow-sm">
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
						<h3 className="mb-3 text-xl font-semibold text-gray-900">
							Slow-moving agencies or internal teams
						</h3>
						<p className="text-[15px] leading-relaxed text-gray-600">
							Months of meetings. Endless scope discussions. By
							the time something ships, requirements have changed.
							Technical debt piles up because &quot;we&apos;ll fix
							it later.&quot;
						</p>
					</div>
				</div>

				{/* The Real Cost Banner */}
				<div className="mx-auto flex max-w-5xl flex-col items-center rounded-2xl border border-red-100 bg-red-50 p-8 text-center md:p-10">
					<div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-red-600">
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
					<h3 className="mb-4 text-2xl font-bold text-gray-900">
						The Real Cost
					</h3>
					<p className="max-w-3xl text-lg leading-relaxed text-gray-700">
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

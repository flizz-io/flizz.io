import ProcessCard from './process-card';
import { processData } from './process-data';

export default function ProcessSection() {
	return (
		<section className="w-full py-24 bg-[#fafafa]">
			<div className="flizz-container mx-auto">
				{/* Header */}
				<div className="flex flex-col items-center text-center mb-16">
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
							<circle
								cx="18"
								cy="18"
								r="3"
							></circle>
							<circle
								cx="6"
								cy="6"
								r="3"
							></circle>
							<path d="M13 6h3a2 2 0 0 1 2 2v7"></path>
							<line
								x1="6"
								y1="9"
								x2="6"
								y2="21"
							></line>
						</svg>
						<span className="text-sm font-medium text-gray-700">
							Process
						</span>
					</div>

					<h2 className="text-3xl md:text-5xl font-semibold text-gray-900 tracking-tight mb-4 leading-tight">
						Our Solution Process
					</h2>

					<p className="text-lg text-gray-600 max-w-2xl">
						We don&apos;t just build software. We engineer
						predictable success through a transparent, iterative
						process.
					</p>
				</div>

				{/* Cards Grid */}
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
					{processData.map((step) => (
						<ProcessCard
							key={step.id}
							number={step.number}
							title={step.title}
							description={step.description}
							whatYouGet={step.whatYouGet}
							illustration={step.illustration}
						/>
					))}
				</div>
			</div>
		</section>
	);
}

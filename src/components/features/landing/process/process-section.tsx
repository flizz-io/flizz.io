import ProcessCard from './process-card';
import { processData } from './process-data';

export default function ProcessSection() {
	return (
		<section className="w-full py-24">
			<div className="flizz-container mx-auto">
				{/* Header */}
				<div className="mb-16 flex flex-col items-center text-center">
					<div className="mb-6 inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-1.5 shadow-sm">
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

					<h2 className="mb-4 text-3xl leading-tight font-semibold tracking-tight text-gray-900 md:text-5xl">
						Our Solution Process
					</h2>

					<p className="max-w-2xl text-lg text-gray-600">
						We don&apos;t just build software. We engineer
						predictable success through a transparent, iterative
						process.
					</p>
				</div>

				{/* Cards Grid */}
				<div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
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

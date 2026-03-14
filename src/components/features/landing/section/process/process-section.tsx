import { ProcessCard } from './process-card';

export function ProcessSection() {
	const processData = [
		{
			id: 1,
			number: '1.',
			title: 'Discovery & Strategic Planning',
			description:
				"We don't start coding on day one. We start by understanding your business—current operations, pain points, growth goals, technical constraints. Then we map solutions that actually fit.",
			whatYouGet:
				'Clear technical roadmap, realistic timeline, transparent pricing',
			illustration: (
				<div className="relative flex h-full w-full flex-wrap items-center justify-center gap-4 p-6 opacity-80 mix-blend-multiply">
					{/* Abstract icons representing data/connections */}
					<div className="flex h-10 w-10 items-center justify-center rounded-full border-[1.5px] border-gray-200">
						<div className="h-4 w-4 rotate-45 rounded-sm border-[1.5px] border-gray-300"></div>
					</div>
					<div className="flex h-10 w-10 items-center justify-center rounded-full border-[1.5px] border-gray-200">
						<div className="flex gap-1">
							<div className="h-1.5 w-1.5 rounded-full bg-gray-300"></div>
							<div className="h-1.5 w-1.5 rounded-full bg-gray-300"></div>
						</div>
					</div>
					<div className="flex h-10 w-10 items-center justify-center rounded-full border-[1.5px] border-blue-200 bg-blue-50">
						<svg
							width="16"
							height="16"
							viewBox="0 0 24 24"
							fill="none"
							stroke="#3b82f6"
							strokeWidth="2"
							strokeLinecap="round"
							strokeLinejoin="round"
						>
							<circle
								cx="11"
								cy="11"
								r="8"
							></circle>
							<line
								x1="21"
								y1="21"
								x2="16.65"
								y2="16.65"
							></line>
						</svg>
					</div>
					<div className="flex h-10 w-10 items-center justify-center rounded-full border-[1.5px] border-gray-200">
						<svg
							width="16"
							height="16"
							viewBox="0 0 24 24"
							fill="none"
							stroke="#d1d5db"
							strokeWidth="2"
							strokeLinecap="round"
							strokeLinejoin="round"
						>
							<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
						</svg>
					</div>
					<div className="flex h-10 w-10 items-center justify-center rounded-full border-[1.5px] border-gray-200">
						<div className="h-4 w-4 rounded-full border-[1.5px] border-dashed border-gray-300"></div>
					</div>

					{/* The blue blur effect over the icons */}
					<div className="absolute top-0 right-0 bottom-0 w-1/2 bg-linear-to-r from-transparent to-[#e6f0ff]/80 backdrop-blur-[2px]"></div>
				</div>
			)
		},
		{
			id: 2,
			number: '2.',
			title: 'Architecture & Design',
			description:
				'Smart architecture decisions now prevent expensive problems later. We design systems for your current needs and future growth—database schema, integrations, security, scalability built in from the start.',
			whatYouGet:
				'Technical blueprint, user flow designs, integration plan',
			illustration: (
				<div className="relative flex h-full w-full flex-col items-center justify-center gap-3 p-4">
					<div className="absolute top-1/2 z-0 h-px w-[80%] -translate-y-1/2 border-dashed bg-blue-200" />
					<div className="absolute left-1/2 z-0 h-[80%] w-px -translate-x-1/2 border-dashed bg-blue-200" />

					<div className="relative z-10 grid h-[70%] w-[70%] grid-cols-2 place-items-center gap-6">
						<div className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-100 bg-white shadow-sm">
							<div className="h-4 w-4 rounded-sm bg-gray-200"></div>
						</div>
						<div className="flex h-10 w-10 items-center justify-center rounded-full border border-blue-200 bg-white shadow-sm">
							<div className="h-4 w-4 rounded-full bg-blue-400"></div>
						</div>
						<div className="flex h-10 w-10 rotate-45 items-center justify-center border border-gray-100 bg-white shadow-sm">
							<div className="h-3 w-3 rotate-45 bg-gray-200"></div>
						</div>
						<div className="flex h-10 w-10 flex-col items-center justify-center gap-1 rounded-lg border border-gray-100 bg-white shadow-sm">
							<div className="h-1 w-5 rounded-full bg-gray-200"></div>
							<div className="h-1 w-5 rounded-full bg-gray-200"></div>
							<div className="h-1 w-5 rounded-full bg-gray-200"></div>
						</div>
					</div>
				</div>
			)
		},
		{
			id: 3,
			number: '3.',
			title: 'Development with Regular Progress',
			description:
				'Agile development with weekly check-ins. You see working software regularly, provide feedback, and stay involved. No surprises. No black box development.',
			whatYouGet:
				'Working software every 2 weeks, continuous feedback loop',
			illustration: (
				<div className="relative flex h-full w-full flex-col p-4 pt-8">
					{/* Code editor mock */}
					<div className="relative h-full w-full overflow-hidden rounded-lg border border-gray-100 bg-white p-4 shadow-sm">
						<div className="flex flex-col gap-2 font-mono text-[10px] text-gray-400">
							<div className="flex gap-2">
								<span className="text-gray-300">1</span>
								<span>
									<span className="text-blue-400">
										function
									</span>{' '}
									buildFeature() &#123;
								</span>
							</div>
							<div className="flex gap-2 pl-4">
								<span className="text-gray-300">2</span>
								<span>const result = await ship();</span>
							</div>
							<div className="flex gap-2 pl-4">
								<span className="text-gray-300">3</span>
								<span>
									return{' '}
									<span className="text-green-500">
										&quot;Success&quot;
									</span>
									;
								</span>
							</div>
							<div className="flex gap-2">
								<span className="text-gray-300">4</span>
								<span>&#125;</span>
							</div>
						</div>

						{/* Blur overlay */}
						<div className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-[#e6f0ff] to-transparent backdrop-blur-[1px]"></div>
					</div>
				</div>
			)
		},
		{
			id: 4,
			number: '4.',
			title: 'Testing, Security & Launch',
			description:
				"Rigorous testing across scenarios. Security audits. Performance optimization. We launch when it's actually ready—stable, secure, and reliable.",
			whatYouGet:
				'Production-ready software that works under real-world conditions',
			illustration: (
				<div className="relative flex h-full w-full flex-col justify-end p-4 pb-6">
					{/* Security/Testing mock */}
					<div className="relative flex w-full flex-col gap-3 overflow-hidden rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
						<div className="flex items-center gap-3">
							<div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-green-50 text-green-500">
								<svg
									width="12"
									height="12"
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									strokeWidth="3"
									strokeLinecap="round"
									strokeLinejoin="round"
								>
									<polyline points="20 6 9 17 4 12"></polyline>
								</svg>
							</div>
							<div className="h-2 w-full rounded-md bg-gray-100"></div>
						</div>
						<div className="flex items-center gap-3">
							<div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-green-50 text-green-500">
								<svg
									width="12"
									height="12"
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									strokeWidth="3"
									strokeLinecap="round"
									strokeLinejoin="round"
								>
									<polyline points="20 6 9 17 4 12"></polyline>
								</svg>
							</div>
							<div className="h-2 w-[80%] rounded-md bg-gray-100"></div>
						</div>
						<div className="flex items-center gap-3">
							<div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-blue-100 bg-blue-50 text-blue-500">
								<div className="h-2 w-2 animate-pulse rounded-full bg-blue-500"></div>
							</div>
							<div className="relative h-2 w-[60%] overflow-hidden rounded-md bg-blue-100">
								<div className="absolute inset-y-0 left-0 w-1/2 rounded-md bg-blue-400"></div>
							</div>
						</div>

						<div className="absolute top-0 right-0 bottom-0 w-1/3 bg-linear-to-r from-transparent to-[#e6f0ff]/60 backdrop-blur-[1px]"></div>
					</div>
				</div>
			)
		},
		{
			id: 5,
			number: '5.',
			title: 'Training, Documentation & Support',
			description:
				"Complete handoff with documentation, team training, and optional ongoing support. You're never dependent on us, but we're here when you need us.",
			whatYouGet:
				'Knowledge transfer, technical documentation, support options',
			illustration: (
				<div className="relative flex h-full w-full items-center justify-center gap-4 p-4">
					<div className="flex h-20 w-16 rotate-[-5deg] flex-col gap-2 rounded-md border border-t-8 border-gray-200 border-t-blue-400 bg-white p-2 opacity-90 shadow-sm">
						<div className="h-1 w-full rounded-full bg-gray-100"></div>
						<div className="h-1 w-3/4 rounded-full bg-gray-100"></div>
						<div className="mt-2 h-1 w-full rounded-full bg-gray-100"></div>
						<div className="h-1 w-5/6 rounded-full bg-gray-100"></div>
					</div>

					<div className="absolute left-1/2 z-10 -ml-2 flex h-20 w-16 rotate-[5deg] flex-col gap-2 rounded-md border border-t-8 border-gray-200 border-t-gray-300 bg-white p-2 shadow-sm">
						<div className="h-1 w-[80%] rounded-full bg-gray-100"></div>
						<div className="h-1 w-1/2 rounded-full bg-gray-100"></div>
						<div className="mt-2 flex gap-1">
							<div className="h-4 w-4 rounded-sm bg-blue-50"></div>
							<div className="flex w-full flex-col justify-center gap-1">
								<div className="h-1 w-full rounded-full bg-gray-100"></div>
								<div className="h-1 w-full rounded-full bg-gray-100"></div>
							</div>
						</div>
					</div>
				</div>
			)
		}
	];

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

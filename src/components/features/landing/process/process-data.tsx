export const processData = [
	{
		id: 1,
		number: '1.',
		title: 'Discovery & Strategic Planning',
		description:
			"We don't start coding on day one. We start by understanding your business—current operations, pain points, growth goals, technical constraints. Then we map solutions that actually fit.",
		whatYouGet:
			'Clear technical roadmap, realistic timeline, transparent pricing',
		illustration: (
			<div className="w-full h-full relative p-6 flex flex-wrap gap-4 items-center justify-center opacity-80 mix-blend-multiply">
				{/* Abstract icons representing data/connections */}
				<div className="w-10 h-10 rounded-full border-[1.5px] border-gray-200 flex items-center justify-center">
					<div className="w-4 h-4 border-[1.5px] border-gray-300 rounded-sm rotate-45"></div>
				</div>
				<div className="w-10 h-10 rounded-full border-[1.5px] border-gray-200 flex items-center justify-center">
					<div className="flex gap-1">
						<div className="w-1.5 h-1.5 bg-gray-300 rounded-full"></div>
						<div className="w-1.5 h-1.5 bg-gray-300 rounded-full"></div>
					</div>
				</div>
				<div className="w-10 h-10 rounded-full bg-blue-50 border-[1.5px] border-blue-200 flex items-center justify-center">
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
				<div className="w-10 h-10 rounded-full border-[1.5px] border-gray-200 flex items-center justify-center">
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
				<div className="w-10 h-10 rounded-full border-[1.5px] border-gray-200 flex items-center justify-center">
					<div className="w-4 h-4 rounded-full border-[1.5px] border-gray-300 border-dashed"></div>
				</div>

				{/* The blue blur effect over the icons */}
				<div className="absolute right-0 top-0 bottom-0 w-1/2 bg-linear-to-r from-transparent to-[#e6f0ff]/80 backdrop-blur-[2px]"></div>
			</div>
		)
	},
	{
		id: 2,
		number: '2.',
		title: 'Architecture & Design',
		description:
			'Smart architecture decisions now prevent expensive problems later. We design systems for your current needs and future growth—database schema, integrations, security, scalability built in from the start.',
		whatYouGet: 'Technical blueprint, user flow designs, integration plan',
		illustration: (
			<div className="w-full h-full relative p-4 flex flex-col justify-center items-center gap-3">
				<div className="w-[80%] h-[1px] bg-blue-200 border-dashed absolute top-1/2 -translate-y-1/2 z-0" />
				<div className="w-[1px] h-[80%] bg-blue-200 border-dashed absolute left-1/2 -translate-x-1/2 z-0" />

				<div className="grid grid-cols-2 gap-6 relative z-10 w-[70%] h-[70%] place-items-center">
					<div className="w-10 h-10 bg-white rounded-lg shadow-sm border border-gray-100 flex items-center justify-center">
						<div className="w-4 h-4 bg-gray-200 rounded-sm"></div>
					</div>
					<div className="w-10 h-10 bg-white rounded-full shadow-sm border border-blue-200 flex items-center justify-center">
						<div className="w-4 h-4 bg-blue-400 rounded-full"></div>
					</div>
					<div className="w-10 h-10 bg-white shadow-sm border border-gray-100 rotate-45 flex items-center justify-center">
						<div className="w-3 h-3 bg-gray-200 rotate-45"></div>
					</div>
					<div className="w-10 h-10 bg-white rounded-lg shadow-sm border border-gray-100 flex flex-col items-center justify-center gap-1">
						<div className="w-5 h-1 bg-gray-200 rounded-full"></div>
						<div className="w-5 h-1 bg-gray-200 rounded-full"></div>
						<div className="w-5 h-1 bg-gray-200 rounded-full"></div>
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
		whatYouGet: 'Working software every 2 weeks, continuous feedback loop',
		illustration: (
			<div className="w-full h-full relative p-4 flex flex-col pt-8">
				{/* Code editor mock */}
				<div className="w-full bg-white rounded-lg border border-gray-100 shadow-sm p-4 relative overflow-hidden h-full">
					<div className="flex flex-col gap-2 font-mono text-[10px] text-gray-400">
						<div className="flex gap-2">
							<span className="text-gray-300">1</span>
							<span>
								<span className="text-blue-400">function</span>{' '}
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
			<div className="w-full h-full relative p-4 flex flex-col justify-end pb-6">
				{/* Security/Testing mock */}
				<div className="w-full bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden flex flex-col p-4 gap-3 relative">
					<div className="flex items-center gap-3">
						<div className="w-6 h-6 rounded-full bg-green-50 text-green-500 flex items-center justify-center shrink-0">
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
						<div className="h-2 bg-gray-100 rounded-md w-full"></div>
					</div>
					<div className="flex items-center gap-3">
						<div className="w-6 h-6 rounded-full bg-green-50 text-green-500 flex items-center justify-center shrink-0">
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
						<div className="h-2 bg-gray-100 rounded-md w-[80%]"></div>
					</div>
					<div className="flex items-center gap-3">
						<div className="w-6 h-6 rounded-full bg-blue-50 text-blue-500 flex items-center justify-center shrink-0 border border-blue-100">
							<div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
						</div>
						<div className="h-2 bg-blue-100 rounded-md w-[60%] overflow-hidden relative">
							<div className="absolute inset-y-0 left-0 w-1/2 bg-blue-400 rounded-md"></div>
						</div>
					</div>

					<div className="absolute right-0 top-0 bottom-0 w-1/3 bg-linear-to-r from-transparent to-[#e6f0ff]/60 backdrop-blur-[1px]"></div>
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
			<div className="w-full h-full relative p-4 flex items-center justify-center gap-4">
				<div className="w-16 h-20 bg-white rounded-md shadow-sm border border-gray-200 border-t-8 border-t-blue-400 p-2 flex flex-col gap-2 opacity-90 rotate-[-5deg]">
					<div className="w-full h-1 bg-gray-100 rounded-full"></div>
					<div className="w-3/4 h-1 bg-gray-100 rounded-full"></div>
					<div className="w-full h-1 bg-gray-100 rounded-full mt-2"></div>
					<div className="w-5/6 h-1 bg-gray-100 rounded-full"></div>
				</div>

				<div className="w-16 h-20 bg-white rounded-md shadow-sm border border-gray-200 border-t-8 border-t-gray-300 p-2 flex flex-col gap-2 z-10 rotate-[5deg] absolute left-1/2 -ml-2">
					<div className="w-[80%] h-1 bg-gray-100 rounded-full"></div>
					<div className="w-1/2 h-1 bg-gray-100 rounded-full"></div>
					<div className="flex gap-1 mt-2">
						<div className="w-4 h-4 bg-blue-50 rounded-sm"></div>
						<div className="flex flex-col gap-1 w-full justify-center">
							<div className="w-full h-1 bg-gray-100 rounded-full"></div>
							<div className="w-full h-1 bg-gray-100 rounded-full"></div>
						</div>
					</div>
				</div>
			</div>
		)
	}
];

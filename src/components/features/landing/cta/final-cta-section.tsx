'use client';

export default function FinalCtaSection() {
	return (
		<section className="w-full border-t border-gray-100 bg-gray-50 py-24">
			<div className="flizz-container">
				<div className="items-center gap-16 rounded-3xl border border-gray-100 bg-white p-4 shadow-[0_8px_30px_rgba(0,0,0,0.04)] md:p-12 lg:flex lg:items-start">
					{/* Left Content Column */}
					<div className="flex w-full flex-col justify-center p-4 lg:w-1/2">
						<div className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-1.5">
							<span className="h-2 w-2 animate-pulse rounded-full bg-blue-500"></span>
							<span className="text-sm font-medium text-blue-700">
								Currently accepting new projects
							</span>
						</div>

						<h2 className="mb-6 text-3xl leading-tight font-semibold tracking-tight text-gray-900 md:text-5xl">
							Ready to Build Technology That Actually Works for
							Your Business?
						</h2>

						<p className="mb-10 text-lg leading-relaxed text-gray-600">
							Whether you&apos;re launching something new, scaling
							what&apos;s working, or fixing what&apos;s broken
							&mdash; let&apos;s talk about how we can help you
							get there.
						</p>

						<div className="flex flex-col gap-5">
							{[
								'Free discovery call to explore your needs',
								'Clear proposal with realistic timeline and transparent pricing',
								'You own all code and IP from day one'
							].map((perk, i) => (
								<div
									key={i}
									className="flex items-start gap-4"
								>
									<div className="mt-1 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-green-100">
										<svg
											width="14"
											height="14"
											viewBox="0 0 24 24"
											fill="none"
											stroke="#16a34a"
											strokeWidth="3"
											strokeLinecap="round"
											strokeLinejoin="round"
										>
											<polyline points="20 6 9 17 4 12"></polyline>
										</svg>
									</div>
									<span className="text-base font-medium text-gray-700">
										{perk}
									</span>
								</div>
							))}
						</div>
					</div>

					{/* Right Form Column */}
					<div className="mt-8 w-full lg:mt-0 lg:w-1/2">
						<div className="rounded-2xl border border-gray-200 bg-gray-50 p-6 md:p-8">
							<h3 className="mb-6 text-xl font-semibold text-gray-900">
								Request a Discovery Call
							</h3>
							<form
								className="flex flex-col gap-4"
								onSubmit={(e) => e.preventDefault()}
							>
								<div className="grid grid-cols-1 gap-4 md:grid-cols-2">
									<div className="flex flex-col gap-1.5">
										<label
											htmlFor="firstName"
											className="text-sm font-medium text-gray-700"
										>
											First Name
										</label>
										<input
											id="firstName"
											type="text"
											placeholder="John"
											className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-hidden transition-all focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
										/>
									</div>
									<div className="flex flex-col gap-1.5">
										<label
											htmlFor="lastName"
											className="text-sm font-medium text-gray-700"
										>
											Last Name
										</label>
										<input
											id="lastName"
											type="text"
											placeholder="Doe"
											className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-hidden transition-all focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
										/>
									</div>
								</div>

								<div className="flex flex-col gap-1.5">
									<label
										htmlFor="workEmail"
										className="text-sm font-medium text-gray-700"
									>
										Work Email
									</label>
									<input
										id="workEmail"
										type="email"
										placeholder="john@company.com"
										className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-hidden transition-all focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
									/>
								</div>

								<div className="flex flex-col gap-1.5">
									<label
										htmlFor="project"
										className="text-sm font-medium text-gray-700"
									>
										Tell us about your project
									</label>
									<textarea
										id="project"
										rows={4}
										placeholder="I need help with..."
										className="w-full resize-none rounded-lg border border-gray-300 bg-white px-4 py-3 outline-hidden transition-all focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
									></textarea>
								</div>

								<button className="mt-2 w-full rounded-lg bg-blue-600 px-6 py-4 text-lg font-medium text-white shadow-sm shadow-blue-600/20 transition-colors hover:bg-blue-700">
									Submit Request
								</button>
								<p className="mt-2 text-center text-xs text-gray-500">
									By submitting, you agree to our privacy
									policy. No spam, ever.
								</p>
							</form>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}

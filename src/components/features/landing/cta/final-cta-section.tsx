'use client';

export default function FinalCtaSection() {
	return (
		<section className="w-full py-24 bg-gray-50 border-t border-gray-100">
			<div className="flizz-container">
				<div className="flex flex-col lg:flex-row gap-16 items-center lg:items-start bg-white rounded-3xl p-8 md:p-12 shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-gray-100">
					{/* Left Content Column */}
					<div className="w-full lg:w-1/2 flex flex-col justify-center">
						<div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-100 mb-6 w-fit">
							<span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
							<span className="text-sm font-medium text-blue-700">
								Currently accepting new projects
							</span>
						</div>

						<h2 className="text-3xl md:text-5xl font-semibold text-gray-900 tracking-tight leading-tight mb-6">
							Ready to Build Technology That Actually Works for
							Your Business?
						</h2>

						<p className="text-lg text-gray-600 mb-10 leading-relaxed">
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
									<div className="mt-1 flex-shrink-0 w-6 h-6 rounded-full bg-green-100 flex items-center justify-center">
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
									<span className="text-base text-gray-700 font-medium">
										{perk}
									</span>
								</div>
							))}
						</div>
					</div>

					{/* Right Form Column */}
					<div className="w-full lg:w-1/2 mt-8 lg:mt-0">
						<div className="bg-gray-50 rounded-2xl p-6 md:p-8 border border-gray-200">
							<h3 className="text-xl font-semibold text-gray-900 mb-6">
								Request a Discovery Call
							</h3>
							<form
								className="flex flex-col gap-4"
								onSubmit={(e) => e.preventDefault()}
							>
								<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
											className="w-full bg-white px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-hidden transition-all"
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
											className="w-full bg-white px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-hidden transition-all"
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
										className="w-full bg-white px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-hidden transition-all"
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
										className="w-full bg-white px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-hidden transition-all resize-none"
									></textarea>
								</div>

								<button className="w-full mt-2 bg-blue-600 hover:bg-blue-700 text-white font-medium py-4 px-6 rounded-lg text-lg transition-colors shadow-sm shadow-blue-600/20">
									Submit Request
								</button>
								<p className="text-xs text-center text-gray-500 mt-2">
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

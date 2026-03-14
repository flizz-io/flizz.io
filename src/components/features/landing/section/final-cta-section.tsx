'use client';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

export function FinalCtaSection() {
	return (
		<div className="flizz-container py-18">
			<div className="items-center gap-16 rounded-xl border bg-white p-6 shadow-sm md:p-12 lg:flex">
				{/* Left Content Column */}
				<div className="flex w-full flex-col justify-center p-4 lg:w-1/2">
					<div className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-1.5">
						<span className="h-2 w-2 animate-pulse rounded-full bg-blue-500"></span>
						<span className="text-sm font-medium text-blue-700">
							Currently accepting new projects
						</span>
					</div>

					<h2 className="mb-6 text-3xl leading-tight font-semibold tracking-tight text-gray-900 md:text-5xl">
						Ready to Build Technology That Actually Works for Your
						Business?
					</h2>

					<p className="mb-10 text-lg leading-relaxed text-gray-600">
						Whether you&apos;re launching something new, scaling
						what&apos;s working, or fixing what&apos;s broken
						&mdash; let&apos;s talk about how we can help you get
						there.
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
								<div className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-green-100">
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
					<Card className="rounded-2xl border border-gray-200 bg-gray-50 p-6 md:p-8">
						<h3 className="mb-6 text-xl font-semibold text-gray-900">
							Request a Discovery Call
						</h3>
						<form
							className="flex flex-col gap-4"
							onSubmit={(e) => e.preventDefault()}
						>
							<div className="grid grid-cols-1 gap-4 md:grid-cols-2">
								<div className="flex flex-col gap-1.5">
									<Label
										htmlFor="firstName"
										className="text-sm font-medium text-gray-700"
									>
										First Name
									</Label>
									<Input
										id="firstName"
										type="text"
										placeholder="John"
										className="h-10 ring-blue-200! focus:border-blue-500!"
									/>
								</div>
								<div className="flex flex-col gap-1.5">
									<Label
										htmlFor="lastName"
										className="text-sm font-medium text-gray-700"
									>
										Last Name
									</Label>
									<Input
										id="lastName"
										type="text"
										placeholder="Doe"
										className="h-10 ring-blue-200! focus:border-blue-500!"
									/>
								</div>
							</div>

							<div className="flex flex-col gap-1.5">
								<Label
									htmlFor="workEmail"
									className="text-sm font-medium text-gray-700"
								>
									Work Email
								</Label>
								<Input
									id="workEmail"
									type="email"
									placeholder="john@company.com"
									className="h-10 ring-blue-200! focus:border-blue-500!"
								/>
							</div>

							<div className="flex flex-col gap-1.5">
								<Label
									htmlFor="project"
									className="text-sm font-medium text-gray-700"
								>
									Tell us about your project
								</Label>
								<Textarea
									id="project"
									rows={4}
									placeholder="I need help with..."
									className="h-40 ring-blue-200! focus:border-blue-500!"
								></Textarea>
							</div>

							<Button className="mt-2 h-12 w-full rounded-lg bg-blue-600 px-6 py-4 text-lg font-medium text-white shadow-sm shadow-blue-600/20 transition-colors hover:bg-blue-700">
								Submit Request
							</Button>
							<p className="mt-2 text-center text-xs text-gray-500">
								By submitting, you agree to our privacy policy.
								No spam, ever.
							</p>
						</form>
					</Card>
				</div>
			</div>
		</div>
		// </section>
	);
}

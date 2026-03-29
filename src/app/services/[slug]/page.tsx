import { Rocket } from 'lucide-react';
import { Metadata } from 'next';

import data from '@/mock-data/services.json';

import {
	Card,
	CardContent,
	CardDescription,
	CardTitle
} from '@/components/ui/card';

export async function generateMetadata({
	params
}: {
	params: { slug: string };
}): Promise<Metadata> {
	const { slug } = await params;
	const service = data.find((s) => s.slug === slug);

	return {
		title: service?.heading,
		description: service?.subHeading
	};
}

export default async function ServiceDetails({
	params
}: {
	params: { slug: string };
}) {
	const { slug } = await params;

	const service = data.find((item) => item.slug === slug);

	if (!service) {
		return (
			<div className="grid h-screen place-items-center">
				<h1 className="text-2xl">Page not found</h1>
			</div>
		);
	}

	return (
		<div className="mt-10 flex min-h-screen justify-center py-20 md:mt-20">
			<div className="flizz-container mx-auto space-y-20">
				{/* HERO */}
				<div className="relative mb-24 text-center">
					<span className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-1.5 text-sm font-bold tracking-wide text-blue-600 uppercase">
						<Rocket size={16} /> {service.heading}
					</span>

					<h2 className="mb-10 text-center text-3xl font-bold">
						{service.subHeading}
					</h2>

					<p className="mx-auto mt-4 text-[clamp(0.875rem,0.7679rem+0.4762vw,1.125rem)] leading-relaxed text-gray-600">
						{service.text}
					</p>
				</div>

				<section className="py-12">
					<h3 className="mb-12 text-center text-3xl font-extrabold tracking-tight">
						You Need Us If
					</h3>

					<div className="mx-auto grid gap-4 sm:grid-cols-2">
						{service.youNeedUsIf.map((item, i) => (
							<Card key={i}>
								<CardContent className="flex gap-4">
									<div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-600">
										<svg
											xmlns="http://www.w3.org/2000/svg"
											fill="none"
											viewBox="0 0 24 24"
											strokeWidth={3}
											stroke="currentColor"
											className="h-3.5 w-3.5"
										>
											<path
												strokeLinecap="round"
												strokeLinejoin="round"
												d="m4.5 12.75 6 6 9-13.5"
											/>
										</svg>
									</div>
									<CardTitle className="leading-relaxed font-medium text-gray-700">
										{item}
									</CardTitle>
								</CardContent>
							</Card>
						))}
					</div>
				</section>

				{/* HOW WE DO IT  */}
				<section className="py-16">
					<h3 className="mb-16 text-center text-3xl font-extrabold tracking-tight">
						How We Do It
					</h3>

					<div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
						{service.howWeDoIt.map((step, i) => (
							<Card
								key={i}
								className="group relative rounded-3xl p-5 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 hover:shadow-xl"
							>
								<CardTitle className="mb-4 text-[clamp(1.25rem,1.1964rem+0.2381vw,1.375rem)] font-bold text-gray-900">
									{step.title}
								</CardTitle>
								<CardDescription className="leading-relaxed text-gray-600">
									{step.description}
								</CardDescription>

								{/* Subtle Background Glow */}
								<div className="absolute inset-0 -z-10 rounded-3xl bg-linear-to-br from-blue-50 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
							</Card>
						))}
					</div>
				</section>

				{/* WHAT YOU GET */}
				<section>
					<h3 className="my-20 text-center text-3xl font-extrabold">
						What You Get
					</h3>

					<div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
						{service.whatYouGet.map((item, i) => (
							<Card
								key={i}
								className="rounded-xl border p-5 transition hover:border-blue-500"
							>
								<CardTitle className="mb-2 font-semibold">
									{item.title}
								</CardTitle>
								<CardDescription className="text-gray-600">
									{item.description}
								</CardDescription>
							</Card>
						))}
					</div>
				</section>
			</div>
		</div>
	);
}

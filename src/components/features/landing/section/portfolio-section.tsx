import { Card } from '@/components/ui/card';

export function PortfolioSection() {
	const Portfoliodata = [
		{ id: 1, description: 'Case Study Coming Soon' },
		{ id: 2, description: 'Case Study Coming Soon' },
		{ id: 3, description: 'Case Study Coming Soon' }
	];
	return (
		<section className="w-full bg-white py-24">
			<div className="flizz-container mx-auto flex flex-col items-center text-center">
				<span className="mb-4 text-sm font-bold tracking-wider text-blue-600 uppercase">
					Portfolio
				</span>
				<h2 className="mb-16 text-3xl font-semibold tracking-tight text-gray-900 md:text-5xl">
					Real Projects, Real Impact
				</h2>

				{/* Empty placeholder boxes for future case studies */}
				<div className="grid w-full grid-cols-1 gap-6 opacity-60 md:grid-cols-2 lg:grid-cols-3">
					{Portfoliodata.map((data) => (
						<Card
							key={data.id}
							className="flex h-64 w-full items-center justify-center bg-gray-100"
						>
							<span className="text-2xl font-medium text-gray-400">
								{data.description}
							</span>
						</Card>
					))}
				</div>
			</div>
		</section>
	);
}

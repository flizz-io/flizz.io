import React from 'react';
import { ShieldCheck, CalendarClock, Zap } from 'lucide-react';

import { Card, CardContent } from '@/components/ui/card';

interface USPProps {
	description: string;
	icon: React.ReactNode;
}

export const USPSection = () => {
	const features: USPProps[] = [
		{
			icon: <ShieldCheck className="h-8 w-8 text-emerald-500" />,
			description:
				'30-90 day warranty on all work we stand behind what we build'
		},
		{
			icon: <CalendarClock className="h-8 w-8 text-blue-500" />,

			description:
				'Realistic timelines with weekly progress see works, not words'
		},
		{
			icon: <Zap className="h-8 w-8 text-amber-500" />,

			description:
				'Built to evolve add features and scale without expensive rebuilds'
		}
	];

	return (
		<section className="bg-white py-16 dark:bg-slate-950">
			<div className="flizz-container mx-auto">
				<h2 className="mb-10 text-center text-2xl font-bold text-slate-900 md:text-3xl dark:text-white">
					3 Key USPs / Objections
				</h2>

				<div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
					{features.map((feature, index) => (
						<Card
							key={index}
							className="border p-6 transition-colors hover:border-blue-500"
						>
							<div className="mb-4">{feature.icon}</div>

							<CardContent className="p-0 text-lg font-medium text-slate-700 dark:text-slate-300">
								{feature.description}
							</CardContent>
						</Card>
					))}
				</div>
			</div>
		</section>
	);
};

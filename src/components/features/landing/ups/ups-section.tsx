import React from 'react';
import { ShieldCheck, CalendarClock, Zap } from 'lucide-react';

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
			<div className="mx-auto max-w-6xl px-6">
				<h2 className="mb-10 text-center text-2xl font-bold text-slate-900 md:text-left md:text-3xl dark:text-white">
					3 Key USPs / Objections
				</h2>

				<div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
					{features.map((feature, index) => (
						<div
							key={index}
							className="flex gap-4 rounded-2xl border border-slate-100 bg-slate-50/50 p-6 transition-colors duration-300 hover:border-blue-500/50 dark:border-slate-800 dark:bg-slate-900/50"
						>
							<div className="shrink-0">{feature.icon}</div>
							<p className="text-lg leading-snug font-medium text-slate-700 dark:text-slate-300">
								{feature.description}
							</p>
						</div>
					))}
				</div>
			</div>
		</section>
	);
};

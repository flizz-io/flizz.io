import React from 'react';
import { ShieldCheck, CalendarClock, Zap } from 'lucide-react';

interface USPProps {
	description: string;
	icon: React.ReactNode;
}

export const USPSection = () => {
	const features: USPProps[] = [
		{
			icon: <ShieldCheck className="w-8 h-8 text-emerald-500" />,
			description:
				'30-90 day warranty on all work we stand behind what we build'
		},
		{
			icon: <CalendarClock className="w-8 h-8 text-blue-500" />,

			description:
				'Realistic timelines with weekly progress see works, not words'
		},
		{
			icon: <Zap className="w-8 h-8 text-amber-500" />,

			description:
				'Built to evolve add features and scale without expensive rebuilds'
		}
	];

	return (
		<section className="py-16 bg-white dark:bg-slate-950">
			<div className="max-w-6xl mx-auto px-6">
				<h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-10 text-center md:text-left">
					3 Key USPs / Objections
				</h2>

				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
					{features.map((feature, index) => (
						<div
							key={index}
							className="flex gap-4 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 hover:border-blue-500/50 transition-colors duration-300"
						>
							<div className="shrink-0">{feature.icon}</div>
							<p className="text-lg font-medium text-slate-700 dark:text-slate-300 leading-snug">
								{feature.description}
							</p>
						</div>
					))}
				</div>
			</div>
		</section>
	);
};

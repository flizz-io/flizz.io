'use client';

import { motion } from 'motion/react';
import { TrendingUp, Maximize, Shield, Zap, Handshake } from 'lucide-react';

import { Card, CardContent, CardTitle } from '@/components/ui/card';

const values = [
	{
		title: 'ROI Over Features',
		icon: TrendingUp,
		quote: "We don't build to impress - we build to deliver business results. Every feature justified by impact on revenue, costs, or competitive position.",
		impact: 'Technology spending with measurable returns.'
	},
	{
		title: 'Systems That Scale Economics',
		icon: Maximize,
		quote: 'Handle 10x more work without 10x more people. Technology that improves unit economics as you grow.',
		impact: 'Profitable scaling, not just growth.'
	},
	{
		title: 'Competitive Moats',
		icon: Shield,
		quote: "Custom capabilities competitors can't copy with off-the-shelf tools. Unique workflows. Proprietary integrations.",
		impact: 'Defensible advantages in your market.'
	},
	{
		title: 'Speed as Strategy',
		icon: Zap,
		quote: 'Markets move fast. We help you move faster. MVP in weeks. Features in days. Decisions in hours.',
		impact: 'Capture opportunities before competitors do.'
	},
	{
		title: 'Strategic Partnership',
		icon: Handshake,
		quote: 'We challenge assumptions. Suggest alternatives. Optimize for outcomes, not outputs.',
		impact: 'Better solutions, often at lower cost than originally planned.'
	}
];

export function ValuesSection() {
	return (
		<div className="flizz-container mx-auto my-20">
			<div className="mb-10 text-center">
				<motion.h2
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.6 }}
					className="text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl"
				>
					Values That Drive Results
				</motion.h2>
			</div>

			<div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
				{values.map((value, index) => (
					<motion.div
						key={value.title}
						initial={{ opacity: 0, y: 30 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
						transition={{ duration: 0.5, delay: index * 0.1 }}
					>
						<Card className="group h-full border-neutral-200 bg-white p-8 transition-all duration-500 ease-out hover:-translate-y-2">
							<div className="grid size-14 place-items-center rounded-2xl bg-neutral-100 text-neutral-600 transition-all duration-300 group-hover:scale-110 group-hover:rotate-6 group-hover:bg-blue-600 group-hover:text-white">
								<value.icon size={28} />
							</div>
							<CardTitle className="text-[20px] font-medium tracking-tight text-neutral-900 transition-colors group-hover:text-blue-600">
								{value.title}
							</CardTitle>

							<CardContent className="p-0 text-lg leading-relaxed text-neutral-500">
								{value.quote}
							</CardContent>

							<div className="mt-auto">
								<div className="mb-4 h-0.5 w-12 bg-blue-600 transition-all duration-500 group-hover:w-full" />

								<p className="text-xs font-black tracking-[0.2em] text-blue-600/80 uppercase">
									Business Impact
								</p>

								<p className="mt-2 text-base font-semibold text-neutral-800">
									{value.impact}
								</p>
							</div>
						</Card>
					</motion.div>
				))}
			</div>
		</div>
	);
}

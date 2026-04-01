'use client';

import Link from 'next/link';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

import { Card, CardDescription, CardTitle } from '@/components/ui/card';
import type { Service } from '@/types/services';

interface ServiceCardProps {
	service: Service;
	index: number;
}

export default function ServiceCard({ service, index }: ServiceCardProps) {
	return (
		<motion.div
			initial={{ opacity: 0, y: 30 }}
			whileInView={{ opacity: 1, y: 0 }}
			viewport={{ once: true }}
			transition={{ duration: 0.5, delay: index * 0.1 }}
		>
			<Link
				href={`/services/${service.slug}`}
				className="group block h-full"
			>
				<Card className="relative h-full overflow-hidden rounded-xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:shadow-md">
					<div className="absolute -top-5 -right-5 h-20 w-20 rounded-full bg-blue-50 transition-all duration-500 group-hover:scale-150 group-hover:bg-blue-100/50" />

					<div className="relative space-y-2">
						<CardTitle className="text-lg font-semibold text-slate-800 group-hover:text-blue-600">
							{service.heading}
						</CardTitle>

						<CardDescription className="line-clamp-2 text-sm text-slate-500">
							{service.subHeading}
						</CardDescription>
					</div>

					<div className="mt-3 flex items-center gap-1 text-sm font-medium text-blue-600 opacity-0 group-hover:translate-x-1 group-hover:opacity-100">
						<span>View Details</span>
						<ArrowRight size={14} />
					</div>

					<span className="absolute bottom-0 left-0 h-0.5 w-0 bg-linear-to-r from-blue-400 to-blue-600 transition-all duration-500 group-hover:w-full" />
				</Card>
			</Link>
		</motion.div>
	);
}

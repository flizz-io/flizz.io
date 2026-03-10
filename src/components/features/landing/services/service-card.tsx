'use client';

import { motion } from 'motion/react';
import { ReactNode } from 'react';

export interface ServiceCardProps {
	title: string;
	description: string;
	illustration: ReactNode;
	delay?: number;
}

export default function ServiceCard({
	title,
	description,
	illustration,
	delay = 0
}: ServiceCardProps) {
	return (
		<motion.div
			initial={{ opacity: 0, y: 30 }}
			whileInView={{ opacity: 1, y: 0 }}
			viewport={{ once: true, margin: '-50px' }}
			transition={{ duration: 0.7, ease: [0.25, 1, 0.5, 1], delay }}
			className="bg-white rounded-[24px] p-6 border border-gray-100 shadow-[0_4px_30px_-5px_rgba(0,0,0,0.05)] hover:shadow-[0_8px_40px_-5px_rgba(0,0,0,0.08)] transition-shadow duration-300 w-full flex flex-col items-center h-full"
		>
			<div className="w-full bg-[#fafcff] rounded-[16px] h-[220px] mb-6 overflow-hidden relative border border-gray-50 flex items-center justify-center">
				{illustration}
			</div>

			<div className="w-full mt-auto">
				<h3 className="text-[20px] font-medium text-gray-900 mb-2 leading-tight">
					{title}
				</h3>
				<p className="text-gray-500 text-[15px] leading-relaxed">
					{description}
				</p>
			</div>
		</motion.div>
	);
}

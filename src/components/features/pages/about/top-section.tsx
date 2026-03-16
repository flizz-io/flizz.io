'use client';

import { motion } from 'motion/react';

export function TopSection() {
	return (
		<div className="flizz-container mx-auto flex min-h-[30vh] items-center justify-center md:min-h-[50vh]">
			<motion.div
				initial={{ opacity: 0, y: 30 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.8, ease: 'easeOut' }}
				className="max-w-4xl text-center"
			>
				<h1 className="text-[clamp(2rem,1rem+6vw,5rem)] leading-tight font-medium tracking-tight text-gray-900">
					Accelerate Growth,
					<br /> Not Complexity
				</h1>
			</motion.div>
		</div>
	);
}

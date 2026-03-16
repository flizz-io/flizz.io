'use client';

import { motion } from 'motion/react';

export function MissionSection() {
	const containerVariants = {
		initial: { opacity: 0 },
		whileInView: {
			opacity: 1,
			transition: { staggerChildren: 0.2 }
		}
	};

	const itemVariants = {
		initial: { opacity: 0, y: 20 },
		whileInView: { opacity: 1, y: 0, transition: { duration: 0.6 } }
	};
	return (
		<section className="bg-neutral-50 px-4 py-10 sm:px-6 lg:px-8">
			<div className="flizz-container mx-auto">
				<div className="flex flex-col items-center text-center">
					<motion.div
						variants={containerVariants}
						initial="initial"
						whileInView="whileInView"
						viewport={{ once: true }}
					>
						<motion.div
							variants={itemVariants}
							className="mx-auto w-fit rounded-full bg-blue-100 px-4 py-1.5 text-sm font-semibold tracking-wider text-blue-600 uppercase"
						>
							Our Mission
						</motion.div>
						<motion.h2
							variants={itemVariants}
							className="mt-6 text-[clamp(1.5rem,1rem+3vw,3rem)] font-bold tracking-tight text-neutral-900"
						>
							To Solve the Technology Problems that Hold
							Businesses Back
						</motion.h2>
					</motion.div>

					<motion.div
						initial={{ opacity: 0, scaleX: 0 }}
						whileInView={{ opacity: 1, scaleX: 1 }}
						viewport={{ once: true }}
						transition={{ duration: 0.8, delay: 0.2 }}
						className="mt-8 h-1 w-24 rounded-full bg-blue-600"
					/>
				</div>
			</div>
		</section>
	);
}

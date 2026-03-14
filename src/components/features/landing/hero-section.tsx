'use client';

import { motion, useMotionValue, useSpring, Variants } from 'motion/react';
import React, { useState } from 'react';

import { Card } from '@/components/ui/card';
import { Button } from '@base-ui/react';

export default function HeroSection() {
	const x = useMotionValue(0);
	const y = useMotionValue(0);

	const smoothX = useSpring(x, { stiffness: 90, damping: 18 });
	const smoothY = useSpring(y, { stiffness: 90, damping: 18 });

	const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
		const rect = e.currentTarget.getBoundingClientRect();

		const centerX = rect.left + rect.width / 2;
		const centerY = rect.top + rect.height / 2;

		const moveX = (e.clientX - centerX) * 0.35;
		const moveY = (e.clientY - centerY) * 0.35;

		x.set(Math.max(-200, Math.min(200, moveX)));
		y.set(Math.max(-200, Math.min(200, moveY)));
	};

	const handleMouseLeave = () => {
		x.set(0);
		y.set(0);
	};

	const container: Variants = {
		hidden: { opacity: 0 },
		show: {
			opacity: 1,
			transition: {
				staggerChildren: 0.25
			}
		}
	};

	const item: Variants = {
		hidden: { opacity: 0, y: 80 },
		show: {
			opacity: 1,
			y: 0,
			transition: {
				duration: 0.9,
				ease: 'easeOut'
			}
		}
	};

	const [opnemodal, setOpenModal] = useState(false);

	return (
		<div className="relative h-screen w-full overflow-hidden">
			<video
				className="absolute top-0 left-0 z-1 h-full w-full mask-b-from-0 mask-b-to-99% object-cover"
				src="/bannervideo.mp4"
				autoPlay
				loop
				muted
				playsInline
			/>

			<div className="absolute inset-0 z-2 bg-white/70" />

			<motion.div
				variants={container}
				initial="hidden"
				animate="show"
				className="relative z-3 mx-auto flex h-full w-full flex-col items-center justify-center px-4 pt-32 pb-20 text-center sm:px-6 lg:px-8"
			>
				<motion.div
					variants={item}
					className="max-w-4xl space-y-4 md:space-y-6"
				>
					<h1 className="grid text-[clamp(1.625rem,0.5rem+5vw,4.25rem)] leading-[1.2] font-medium tracking-tight text-gray-900">
						<span className="bg-linear-to-r from-neutral-600 via-neutral-950 to-neutral-600 bg-clip-text text-balance text-transparent">
							Your Technology Partner for
						</span>
						<span className="text-[#2563eb]">What&apos;s Next</span>
					</h1>

					<div className="mx-auto max-w-4xl space-y-4 p-6 md:p-8">
						<h2 className="text-[clamp(1rem,0.8393rem+0.7143vw,1.375rem)] font-medium text-gray-800">
							We build transparent, maintainable systems that give
							you freedom to pivot, scale, or switch vendors
							without starting over.
						</h2>
						<p className="text-base text-[clamp(0.875rem,0.8214rem+0.2381vw,1rem)] leading-relaxed text-gray-600">
							Technology decisions have long-term consequences. We
							bring both technical expertise and business
							perspective to every project, building solutions
							that align with where you&apos;re going, not just
							where you are.
						</p>
					</div>
				</motion.div>

				<motion.div
					variants={item}
					className="mt-8 flex w-full max-w-3xl flex-col items-center justify-center gap-4 sm:flex-row"
				>
					<motion.div
						onClick={() => setOpenModal(true)}
						variants={item}
						style={{ x: smoothX, y: smoothY }}
						onMouseMove={handleMouseMove}
						onMouseLeave={handleMouseLeave}
						className="rounded-full"
					>
						<Button className="relative isolate grid size-30 place-items-center rounded-full text-sm font-medium md:size-40 md:text-lg">
							<span className="absolute inset-0 -z-1 animate-[rotate-infinity_6s_linear_infinite] rounded-full bg-linear-to-b from-blue-500 to-cyan-400 blur-lg" />
							<span className="absolute inset-0 z-2 rounded-full border border-white" />
							<span className="text-white">Get Started</span>
						</Button>
					</motion.div>
				</motion.div>
			</motion.div>

			{opnemodal && (
				<div
					onClick={() => setOpenModal(false)}
					className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
				>
					<Card
						onClick={(e) => e.stopPropagation()}
						className="z-5 flex w-full max-w-md flex-col items-center rounded-xl bg-white p-8 shadow-2xl"
					>
						<h3 className="mb-4 text-xl font-bold text-gray-900">
							Discovery Call
						</h3>
						<p className="mb-6 text-center text-gray-500">
							Select a time that works for you to discuss your
							project.
						</p>
						<Button
							onClick={() => setOpenModal(false)}
							className="w-full rounded-lg bg-gray-100 py-3 font-medium text-gray-800 transition-colors hover:bg-gray-200"
						>
							Close
						</Button>
					</Card>
				</div>
			)}
		</div>
	);
}

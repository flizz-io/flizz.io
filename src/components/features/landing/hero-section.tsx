'use client';
import { motion, useMotionValue, useSpring, Variants } from 'motion/react';
import React, { useState } from 'react';

export default function HeroSection() {
	const x = useMotionValue(0);
	const y = useMotionValue(0);

	const smoothX = useSpring(x, { stiffness: 90, damping: 18 });
	const smoothY = useSpring(y, { stiffness: 90, damping: 18 });

	const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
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
				className="absolute top-0 left-0 z-0 h-full w-full object-cover"
				src="/bannervideo.mp4"
				autoPlay
				loop
				muted
				playsInline
			/>

			<motion.div
				variants={container}
				initial="hidden"
				animate="show"
				className="relative z-2 mx-auto flex h-full w-full flex-col items-center justify-center bg-white/70 px-4 pt-32 pb-20 text-center sm:px-6 lg:px-8"
			>
				<motion.div
					variants={item}
					className="max-w-4xl space-y-6"
				>
					<h1 className="p-4 text-4xl leading-[1.1] font-semibold tracking-tight text-gray-900 md:text-6xl lg:text-7xl">
						Your Technology Partner for{' '}
						<br className="hidden md:block" />
						<span className="text-[#2563eb]">What&apos;s Next</span>
					</h1>

					<div className="mx-auto max-w-3xl space-y-4 p-6 md:p-8">
						<h2 className="text-xl font-medium text-gray-800 md:text-2xl">
							We build transparent, maintainable systems that give
							you freedom to pivot, scale, or switch vendors
							without starting over.
						</h2>
						<p className="text-base leading-relaxed text-gray-600 md:text-lg">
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
					<motion.button
						onClick={() => setOpenModal(true)}
						variants={item}
						style={{ x: smoothX, y: smoothY }}
						onMouseMove={handleMouseMove}
						onMouseLeave={handleMouseLeave}
						className="relative flex h-40 w-40 cursor-pointer items-center justify-center rounded-full border border-white/70 bg-linear-to-b from-blue-500 to-cyan-400 text-lg font-medium text-white shadow-[0_0_80px_rgba(59,130,246,0.7)]"
					>
						Get Started
					</motion.button>
				</motion.div>
			</motion.div>

			{opnemodal && (
				<div
					onClick={() => setOpenModal(false)}
					className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
				>
					<div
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
						<button
							onClick={() => setOpenModal(false)}
							className="w-full rounded-lg bg-gray-100 py-3 font-medium text-gray-800 transition-colors hover:bg-gray-200"
						>
							Close
						</button>
					</div>
				</div>
			)}
		</div>
	);
}

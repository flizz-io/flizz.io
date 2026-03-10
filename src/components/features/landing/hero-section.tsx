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
		<div className="relative w-full h-screen overflow-hidden max-md:h-175 ">
			<video
				className="absolute top-0 left-0 w-full h-full object-cover z-0"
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
				className="relative bg-white/70 z-2 w-full  mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20 flex flex-col items-center justify-center  h-full text-center"
			>
				<motion.div
					variants={item}
					className="max-w-4xl space-y-6"
				>
					<h1 className="font-semibold text-4xl md:text-6xl lg:text-7xl leading-[1.1] tracking-tight text-gray-900  p-4 ">
						Your Technology Partner for{' '}
						<br className="hidden md:block" />
						<span className="text-[#2563eb]">What&apos;s Next</span>
					</h1>

					<div className=" p-6 md:p-8  max-w-3xl mx-auto space-y-4">
						<h2 className="text-xl md:text-2xl font-medium text-gray-800">
							We build transparent, maintainable systems that give
							you freedom to pivot, scale, or switch vendors
							without starting over.
						</h2>
						<p className="text-gray-600 text-base md:text-lg leading-relaxed">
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
					className="mt-8 flex flex-col sm:flex-row gap-4 justify-center items-center w-full max-w-3xl"
				>
					<motion.button
						onClick={() => setOpenModal(true)}
						variants={item}
						style={{ x: smoothX, y: smoothY }}
						onMouseMove={handleMouseMove}
						onMouseLeave={handleMouseLeave}
						className="relative flex items-center justify-center w-40 h-40 rounded-full text-white text-lg font-medium bg-linear-to-b from-blue-500 to-cyan-400 shadow-[0_0_80px_rgba(59,130,246,0.7)] border border-white/70 cursor-pointer"
					>
						Get Started
					</motion.button>
				</motion.div>

				{/* <motion.div variants={item} className="mt-12 w-full max-w-4xl bg-white/95 backdrop-blur-md rounded-xl p-6 shadow-sm border border-gray-100 text-left">
					<ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
						{[
							"30-90 day warranty on all work - we stand behind what we build",
							"Realistic timelines with weekly progress - see works, not words",
							"Built to evolve - add features and scale without expensive rebuilds"
						].map((usp, i) => (
							<li key={i} className="flex items-start gap-3">
								<div className="mt-1 flex-shrink-0 w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center">
									<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
								</div>
								<span className="text-sm text-gray-700 leading-snug">{usp}</span>
							</li>
						))}
					</ul>
				</motion.div> */}
			</motion.div>

			{/* Social Proof Section inside Hero but below fold */}
			{/* <div className="relative z-10 w-full bg-white border-t border-gray-100 py-12 pb-24">
				<div className="max-w-7xl mx-auto px-4 text-center">
					<p className="text-sm font-medium text-gray-500 uppercase tracking-widest mb-8">
						Trusted by businesses building what's next
					</p>
					<div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-60 grayscale">
					
						<div className="flex items-center gap-2"><div className="w-8 h-8 bg-gray-400 rounded-md"></div><span className="text-xl font-bold text-gray-700">AcmeCorp</span></div>
						<div className="flex items-center gap-2"><div className="w-8 h-8 rounded-full border-4 border-gray-400"></div><span className="text-xl font-bold text-gray-700">TechFlow</span></div>
						<div className="flex items-center gap-2"><div className="w-8 h-8 bg-gray-400 rotate-45"></div><span className="text-xl font-bold text-gray-700">NovaSys</span></div>
						<div className="flex items-center gap-2"><div className="w-0 h-0 border-l-[16px] border-l-transparent border-b-[28px] border-b-gray-400 border-r-[16px] border-r-transparent"></div><span className="text-xl font-bold text-gray-700">Vertex</span></div>
						<div className="flex items-center gap-2"><div className="w-8 h-8 rounded-bl-xl rounded-tr-xl bg-gray-400"></div><span className="text-xl font-bold text-gray-700">OmniScale</span></div>
					</div>
				</div>
			</div> */}

			{opnemodal && (
				<div
					onClick={() => setOpenModal(false)}
					className="fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-center z-50"
				>
					<div
						onClick={(e) => e.stopPropagation()}
						className="bg-white rounded-xl shadow-2xl z-5 max-w-md w-full p-8 flex flex-col items-center"
					>
						<h3 className="text-xl font-bold text-gray-900 mb-4">
							Discovery Call
						</h3>
						<p className="text-gray-500 mb-6 text-center">
							Select a time that works for you to discuss your
							project.
						</p>
						<button
							onClick={() => setOpenModal(false)}
							className="w-full py-3 bg-gray-100 hover:bg-gray-200 text-gray-800 font-medium rounded-lg transition-colors"
						>
							Close
						</button>
					</div>
				</div>
			)}
		</div>
	);
}

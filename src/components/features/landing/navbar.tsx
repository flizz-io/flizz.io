'use client';
import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';

export default function LandingNavbar() {
	const links = [
		{ id: 1, text: 'Progress', href: '#' },
		{ id: 2, text: 'Service', href: '#' },
		{ id: 3, text: 'Projects', href: '#' },
		{ id: 4, text: 'Pricing', href: '#' },
		{ id: 5, text: 'Blog', href: '#' },
		{ id: 6, text: 'Contact', href: '#' }
	];

	const [scrolled, setScrolled] = useState(false);
	const [isSmallScreen, setIsSmallScreen] = useState(false);
	const [menuOpen, setMenuOpen] = useState(false);

	useEffect(() => {
		const handleScroll = () => {
			setScrolled(window.scrollY > 100);
		};
		window.addEventListener('scroll', handleScroll);
		return () => window.removeEventListener('scroll', handleScroll);
	}, []);

	useEffect(() => {
		const checkScreen = () => {
			const width = window.innerWidth;

			setIsSmallScreen(width >= 767 && width <= 1150);
		};

		checkScreen();
		window.addEventListener('resize', checkScreen);

		return () => window.removeEventListener('resize', checkScreen);
	}, []);

	return (
		<>
			{/* Desktop Navbar */}
			<div
				className={`fixed top-7 left-1/2 -translate-x-1/2 z-10 transition-all duration-600 w-full max-md:hidden px-2.5
${
	scrolled || isSmallScreen
		? 'max-w-200 bg-white/20 shadow-lg backdrop-blur-lg  rounded-full  py-1.5 '
		: 'max-w-300 '
}
`}
			>
				<div className="flex justify-between items-center w-full">
					{/* Logo */}
					<h1 className="px-5 py-2 bg-transparent text-[#3b82f6] text-[17px] font-normal tracking-wide rounded-full border border-blue-200 backdrop-blur-sm">
						Flizz
					</h1>

					{/* Desktop Links */}
					<div className="flex gap-2">
						{links.map((l) => (
							<a
								key={l.id}
								href={l.href}
								className="group relative px-3.5 py-1.5 isolate"
							>
								{l.text}
								<span className="absolute inset-0 bg-white rounded-full -z-1 shadow-md scale-90 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-[scale,opacity] duration-300 will-change-[scale,opacity] text-[13px]" />
							</a>
						))}
					</div>

					{/* Desktop Button */}
					<motion.button
						className="bg-white p-1 shadow rounded-full cursor-pointer"
						initial="initial"
						whileHover="hover"
					>
						<motion.span
							className="block px-4 py-1.5 font-semibold rounded-full"
							variants={{
								initial: { backgroundColor: '#ffffff' },
								hover: { backgroundColor: '#eeeeee' }
							}}
							transition={{ duration: 0.3, ease: 'easeInOut' }}
						>
							Book a Call
						</motion.span>
					</motion.button>
				</div>
			</div>

			{/* Mobile Navbar */}
			<div className="fixed top-5 left-0 w-full bg-white/20 shadow-lg  backdrop-blur-lg rounded-full px-2 py-1.5 flex justify-between items-center md:hidden z-50 ">
				<h1 className="px-5 py-2 bg-transparent text-[#3b82f6] text-[17px] font-normal tracking-wide rounded-full border border-blue-200 backdrop-blur-sm">
					Flizz
				</h1>
				<button
					className="bg-white shadow text-2xl font-bold h-10 w-10 rounded-full "
					onClick={() => setMenuOpen(!menuOpen)}
				>
					{menuOpen ? '✕' : '☰'}
				</button>
			</div>

			<AnimatePresence>
				{menuOpen && (
					<motion.div
						className="fixed top-16 left-0 w-full bg-white shadow-md flex flex-col gap-2 p-4 md:hidden z-40 overflow-hidden"
						initial="hidden"
						animate="visible"
						exit="hidden"
						variants={{
							hidden: { opacity: 0, y: -30 },
							visible: {
								opacity: 1,
								y: 0,
								transition: {
									duration: 0.45,
									ease: 'easeOut',
									when: 'beforeChildren',
									staggerChildren: 0.12
								}
							}
						}}
					>
						{links.map((l) => (
							<motion.a
								key={l.id}
								href={l.href}
								className="px-3 py-2 rounded-md hover:bg-gray-200 transition-colors"
								// onClick={() => setMenuOpen(false)}
								variants={{
									hidden: { opacity: 0, y: -12 },
									visible: {
										opacity: 1,
										y: 0,
										transition: {
											type: 'spring',
											stiffness: 120,
											damping: 14
										}
									}
								}}
							>
								{l.text}
							</motion.a>
						))}

						<motion.button
							className="mt-2 px-5 py-2 bg-[#73b9fd] text-white rounded-full shadow-md"
							variants={{
								hidden: { opacity: 0, y: -12 },
								visible: {
									opacity: 1,
									y: 0,
									transition: {
										type: 'spring',
										stiffness: 120,
										damping: 14
									}
								}
							}}
						>
							Book a Call
						</motion.button>
					</motion.div>
				)}
			</AnimatePresence>
		</>
	);
}

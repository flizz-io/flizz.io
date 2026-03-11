'use client';
import { ChevronDownIcon, MenuIcon, XIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Link from 'next/link';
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
		handleScroll();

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
			<div className="fixed top-2 z-50 w-full px-2 transition-[top,padding] duration-400 md:top-4 md:px-4">
				{/* Desktop Navbar */}
				<div
					className={`mx-auto w-full border px-2 transition-all duration-600 max-[820px]:hidden ${
						scrolled || isSmallScreen
							? 'max-w-200 rounded-full border-white bg-white/60 py-2 shadow-lg/4 backdrop-blur-lg'
							: 'max-w-300 border-transparent'
					} `}
				>
					<div className="flex w-full items-center justify-between">
						{/* Logo */}
						<Link
							href={'/'}
							className="rounded-full border border-blue-200 bg-transparent px-5 py-2 text-[17px] font-normal tracking-wide text-[#3b82f6] backdrop-blur-sm"
						>
							Flizz
						</Link>

						{/* Desktop Links */}
						<div className="flex gap-2">
							{links.map((l) => (
								<a
									key={l.id}
									href={l.href}
									className="group relative isolate px-3.5 py-1.5"
								>
									{l.text}
									<span className="absolute inset-0 -z-1 scale-90 rounded-full bg-white text-[13px] opacity-0 shadow-md transition-[scale,opacity] duration-300 will-change-[scale,opacity] group-hover:scale-100 group-hover:opacity-100" />
								</a>
							))}
						</div>

						{/* Desktop Button */}
						<button className="rounded-full bg-white p-1 shadow-lg/4">
							<span className="block rounded-full px-4 py-1.5 font-semibold transition-colors duration-500 hover:bg-neutral-100">
								Book a Call
							</span>
						</button>
					</div>
				</div>

				{/* Mobile Navbar */}
				<div className="z-50 mx-auto w-full rounded-[28px] border border-white bg-white/40 px-2 py-1.5 shadow-lg/4 backdrop-blur-lg min-[819px]:hidden">
					<div className="flex items-center justify-between">
						<Link
							href={'/'}
							className="rounded-full border border-blue-200 bg-transparent px-5 py-2 text-[17px] font-normal tracking-wide text-[#3b82f6] backdrop-blur-sm"
						>
							Flizz
						</Link>
						<button
							className="grid h-10 w-10 place-items-center rounded-full bg-white text-2xl font-bold"
							onClick={() => setMenuOpen(!menuOpen)}
						>
							{menuOpen ? (
								<XIcon className="size-5" />
							) : (
								<MenuIcon className="size-5" />
							)}
						</button>
					</div>

					<AnimatePresence>
						{menuOpen && (
							<motion.div
								className="grid gap-2 overflow-hidden min-[819px]:hidden"
								initial={{ opacity: 0, height: 0, padding: 0 }}
								animate={{
									opacity: 1,
									height: 368,
									padding: 16
								}}
								exit={{ opacity: 0, height: 0, padding: 0 }}
								transition={{ duration: 0.5 }}
							>
								{links.map((l) => (
									<a
										key={l.id}
										href={l.href}
										className="mx-auto w-fit px-3 py-2"
									>
										{l.text}
									</a>
								))}

								<button className="mx-auto w-fit rounded-full bg-white p-1 shadow-lg/4">
									<span className="block rounded-full px-6 py-1.5 font-semibold transition-colors duration-500 hover:bg-neutral-100">
										Book a Call
									</span>
								</button>
							</motion.div>
						)}
					</AnimatePresence>
				</div>
			</div>

			<AnimatePresence>
				{!scrolled && (
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						exit={{ opacity: 0, y: 20 }}
						transition={{ duration: 0.3 }}
						className="fixed bottom-3 left-1/2 z-5 size-8 -translate-x-1/2 text-blue-400"
					>
						<ChevronDownIcon className="absolute top-0 left-1/2 size-7 -translate-x-1/2" />
						<ChevronDownIcon className="absolute bottom-0 left-1/2 size-4.5 -translate-x-1/2" />
					</motion.div>
				)}
			</AnimatePresence>
		</>
	);
}

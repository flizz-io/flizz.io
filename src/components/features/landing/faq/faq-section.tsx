'use client';

import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';

const faqs = [
	{
		question: "What's your development process?",
		answer: 'We start with discovery to understand your goals and requirements. Then we move to design and architecture planning, followed by iterative development with regular check-ins. You see progress weekly, provide feedback continuously, and we adjust as needed. Post-launch, we offer support and maintenance to ensure everything runs smoothly.'
	},
	{
		question:
			'Do you only build new software or can you work with existing systems?',
		answer: "Both. We build new applications from scratch, modernize legacy systems, integrate with existing tools, add features to current platforms, and optimize performance. Whether you're starting fresh or improving what you have, we adapt to your situation."
	},
	{
		question: 'Can you integrate with our existing systems?',
		answer: "Absolutely. We specialize in connecting disparate systems through APIs, databases, and middleware. Whether it's your CRM, accounting software, inventory system, or legacy applications - we make them work together seamlessly."
	},
	{
		question: 'What if my needs change during development?',
		answer: "Flexibility is core to our process. We use agile methodology with regular checkpoints to accommodate changes. Major scope changes may adjust timeline or budget, but we handle minor pivots and refinements naturally. You're never locked into the wrong direction."
	},
	{
		question: 'What if something breaks after launch?',
		answer: 'All projects include a warranty period (typically 30-90 days) covering bugs and issues related to our work. After that, support agreements cover fixes, updates, and improvements.'
	},
	{
		question: 'How do you ensure the software is secure?',
		answer: 'Security is built into every phase. We follow industry best practices: secure authentication, encrypted data transmission, regular security audits, vulnerability scanning, and compliance with relevant standards.'
	},
	{
		question: 'How do we begin working together?',
		answer: "Schedule a discovery call to discuss your project. We'll explore goals, requirements, and feasibility. If it's a good fit, we provide a detailed proposal with scope, timeline, and cost. After agreement, we kick off with planning and design."
	}
];

export default function FaqSection() {
	const [openIndex, setOpenIndex] = useState<number | null>(0);

	const toggleAccordion = (index: number) => {
		setOpenIndex(openIndex === index ? null : index);
	};

	return (
		<section className="w-full border-t border-gray-100 bg-white py-24">
			<div className="flizz-container">
				<div className="mb-16 text-center">
					<motion.h2
						initial={{ opacity: 0, y: 20 }}
						whileInView={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.5 }}
						className="mb-4 text-3xl font-semibold tracking-tight text-gray-900 md:text-5xl"
					>
						Frequently Asked Questions
					</motion.h2>
					<motion.p
						initial={{ opacity: 0, y: 20 }}
						whileInView={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.5, delay: 0.1 }}
						className="text-lg text-gray-500"
					>
						Everything you need to know about working with us.
					</motion.p>
				</div>

				<div className="flex flex-col gap-4">
					{faqs.map((faq, index) => {
						const isOpen = openIndex === index;

						return (
							<motion.div
								key={index}
								layout
								initial={{ opacity: 0, y: 10 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true }}
								className={`overflow-hidden rounded-2xl border transition-colors duration-300 ${
									isOpen
										? 'border-blue-500 bg-blue-50/30 shadow-sm'
										: 'border-gray-200 bg-white hover:border-blue-300'
								}`}
							>
								<button
									onClick={() => toggleAccordion(index)}
									className="flex w-full items-center justify-between px-6 py-5 text-left focus:outline-none"
								>
									<span
										className={`pr-8 font-medium transition-colors duration-300 ${
											isOpen
												? 'text-blue-700'
												: 'text-gray-900'
										}`}
									>
										{faq.question}
									</span>

									{/* Icon Animation */}
									<motion.span
										animate={{
											rotate: isOpen ? 180 : 0,
											backgroundColor: isOpen
												? '#2563eb'
												: '#f3f4f6',
											color: isOpen
												? '#ffffff'
												: '#6b7280'
										}}
										className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full"
									>
										<svg
											width="20"
											height="20"
											viewBox="0 0 24 24"
											fill="none"
											stroke="currentColor"
											strokeWidth="2"
											strokeLinecap="round"
											strokeLinejoin="round"
										>
											<polyline points="6 9 12 15 18 9"></polyline>
										</svg>
									</motion.span>
								</button>

								{/* Content Animation */}
								<AnimatePresence initial={false}>
									{isOpen && (
										<motion.div
											key="content"
											initial={{ height: 0, opacity: 0 }}
											animate={{
												height: 'auto',
												opacity: 1
											}}
											exit={{ height: 0, opacity: 0 }}
											transition={{
												duration: 0.3,
												ease: [0.04, 0.62, 0.23, 0.98]
											}}
										>
											<div className="border-t border-blue-100/50 px-6 pt-2 pb-6 leading-relaxed text-gray-600">
												{faq.answer}
											</div>
										</motion.div>
									)}
								</AnimatePresence>
							</motion.div>
						);
					})}
				</div>
			</div>
		</section>
	);
}

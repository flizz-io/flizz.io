'use client';

import { motion } from 'motion/react';

import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger
} from '@/components/ui/accordion';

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

export function FaqSection() {
	return (
		<section className="w-full py-24">
			<div className="flizz-container mx-auto">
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
				<Accordion
					type="single"
					collapsible
					className="mx-auto flex w-full max-w-xl flex-col gap-4"
				>
					{faqs.map((faq, index) => (
						<AccordionItem
							key={index}
							value={`item-${index}`}
							className="rounded-2xl border-4 border-white bg-neutral-50 shadow-lg/6"
						>
							<AccordionTrigger className="flex px-6 py-3 text-left text-gray-900 hover:no-underline">
								{faq.question}
							</AccordionTrigger>

							<AccordionContent className="px-6 py-2 leading-relaxed text-gray-600">
								{faq.answer}
							</AccordionContent>
						</AccordionItem>
					))}
				</Accordion>
			</div>
		</section>
	);
}

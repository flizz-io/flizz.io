'use client';

import {
	Zap,
	Layers,
	Settings,
	Smartphone,
	Cpu,
	Activity,
	MessageSquare,
	ShoppingBag,
	ShoppingCart,
	CreditCard,
	Puzzle,
	Monitor,
	ArrowRight
} from 'lucide-react';
import Link from 'next/link';
import { motion } from 'motion/react';

import { Card, CardDescription, CardTitle } from '@/components/ui/card';

export default function Servicepage() {
	const services = [
		{
			id: 1,
			title: 'Single Service MVP',
			icon: <Zap size={24} />,
			desc: 'Launch your core idea quickly with a robust MVP.',
			path: '/services/single-service-mvp'
		},
		{
			id: 2,
			title: 'SaaS Solutions',
			icon: <Layers size={24} />,
			desc: 'Scalable software as a service architecture.',
			path: '/services/saas-solutions'
		},
		{
			id: 3,
			title: 'Custom Software',
			icon: <Settings size={24} />,
			desc: 'Tailor-made software built for your specific needs.',
			path: '/services/custom-software'
		},
		{
			id: 4,
			title: 'PWA Development',
			icon: <Monitor size={24} />,
			desc: 'High-performance Progressive Web Apps.',
			path: '/services/pwa-development'
		},
		{
			id: 5,
			title: 'AI Integration',
			icon: <Cpu size={24} />,
			desc: 'Smart AI features to automate and enhance UX.',
			path: '/services/ai-integration'
		},
		{
			id: 6,
			title: 'Automation',
			icon: <Activity size={24} />,
			desc: 'Workflow automation to save your business time.',
			path: '/services/automation'
		},
		{
			id: 7,
			title: 'AI Chatbots',
			icon: <MessageSquare size={24} />,
			desc: 'Intelligent conversational bots for support.',
			path: '/services/ai-chatbots'
		},
		{
			id: 8,
			title: 'Online Store',
			icon: <ShoppingBag size={24} />,
			desc: 'Full-featured e-commerce platforms.',
			path: '/services/online-store'
		},
		{
			id: 9,
			title: 'Shopify Development',
			icon: <ShoppingCart size={24} />,
			desc: 'Custom Shopify themes and app setups.',
			path: '/services/shopify-development'
		},
		{
			id: 10,
			title: 'Payment Integration',
			icon: <CreditCard size={24} />,
			desc: 'Secure Stripe, SSLCommerz, or PayPal setups.',
			path: '/services/payment-integration'
		},
		{
			id: 11,
			title: 'WP Plugins',
			icon: <Puzzle size={24} />,
			desc: 'Custom WordPress plugin development.',
			path: '/services/wp-plugins'
		},
		{
			id: 12,
			title: 'Mobile App',
			icon: <Smartphone size={24} />,
			desc: 'Cross-platform mobile apps for iOS & Android.',
			path: '/services/mobile-app'
		}
	];

	return (
		<div className="flex min-h-screen w-full items-center justify-center py-20 md:py-32">
			<div className="flizz-container mx-auto">
				<h2 className="mb-12 text-center text-3xl font-bold text-gray-800">
					Our Expert <span className="text-blue-600">Services</span>
				</h2>

				<div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
					{services.map((service, index) => (
						<motion.div
							key={service.id}
							initial={{ opacity: 0, y: 30 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{ duration: 0.5, delay: index * 0.1 }}
						>
							<Link
								href={service.path}
								className="group block h-full"
							>
								<Card className="relative h-full overflow-hidden rounded-xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:shadow-md">
									<div className="absolute -top-5 -right-5 h-20 w-20 rounded-full bg-blue-50 transition-all duration-500 group-hover:scale-150 group-hover:bg-blue-100/50" />

									<div className="relative mb-3 flex h-12 w-12 items-center justify-center rounded-lg bg-blue-50 text-blue-600 transition-all duration-300 group-hover:scale-105 group-hover:bg-blue-600 group-hover:text-white">
										{service.icon}
									</div>

									<div className="relative space-y-2">
										<CardTitle className="text-lg font-semibold text-slate-800 transition-colors duration-300 group-hover:text-blue-600">
											{service.title}
										</CardTitle>

										<CardDescription className="line-clamp-2 text-sm text-slate-500">
											{service.desc}
										</CardDescription>
									</div>

									<div className="mt-3 flex items-center gap-1 text-sm font-medium text-blue-600 opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100">
										<span>View Details</span>
										<ArrowRight size={14} />
									</div>

									<span className="absolute bottom-0 left-0 h-0.5 w-0 bg-linear-to-r from-blue-400 to-blue-600 transition-all duration-500 group-hover:w-full" />
								</Card>
							</Link>
						</motion.div>
					))}
				</div>
			</div>
		</div>
	);
}

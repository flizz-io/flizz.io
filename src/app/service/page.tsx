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
	Monitor
} from 'lucide-react';

import { Card, CardDescription, CardTitle } from '@/components/ui/card';
import Link from 'next/link';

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
					{services.map((service) => (
						<Link
							key={service.id}
							href={service.path}
						>
							<Card className="group relative h-full rounded-2xl border border-gray-100 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 hover:shadow-xl">
								<div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition-colors duration-300 group-hover:rotate-6 group-hover:bg-blue-600 group-hover:text-white">
									{service.icon}
								</div>

								<CardTitle className="mb-3 text-xl font-semibold text-gray-800 transition-colors group-hover:text-blue-600">
									{service.title}
								</CardTitle>
								<CardDescription className="text-sm leading-relaxed text-gray-500">
									{service.desc}
								</CardDescription>

								<div className="absolute bottom-0 left-0 h-1 w-full rounded-b-2xl bg-transparent transition-all duration-300 group-hover:bg-blue-600"></div>
							</Card>
						</Link>
					))}
				</div>
			</div>
		</div>
	);
}

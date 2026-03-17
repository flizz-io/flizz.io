import {
	ShoppingCart,
	Zap,
	Smartphone,
	CreditCard,
	Box,
	LayoutGrid,
	Search,
	ShieldCheck,
	CheckCircle2,
	Globe,
	Target
} from 'lucide-react';

import {
	Card,
	CardContent,
	CardDescription,
	CardTitle
} from '@/components/ui/card';
export default function OnlineStorePage() {
	return (
		<div className="mt-10 flex min-h-screen items-center justify-center py-20 md:mt-20">
			<div className="flizz-container mx-auto">
				{/* --- Header Section --- */}
				<div className="mb-20 text-center">
					<div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-1.5 text-xs font-bold tracking-widest text-blue-600 uppercase">
						<ShoppingCart size={14} /> Online Store Development
					</div>
					<h2 className="mb-6 text-5xl font-black tracking-tight text-slate-900 md:text-7xl">
						E-Commerce That <br />
						<span className="text-blue-600">
							Converts Browsers Into Buyers.
						</span>
					</h2>
					<p className="text-xl leading-relaxed text-slate-600 max-sm:text-sm">
						A beautiful store means nothing if customers abandon at
						checkout. We build e-commerce experiences optimized for
						conversion at every step - fast loading, intuitive
						navigation, frictionless checkout, and mobile-first
						design. Whether you&apos;re launching your first store
						or rebuilding an underperforming one, we create online
						shopping experiences that feel trustworthy, load
						instantly, and guide customers smoothly from product
						discovery to completed purchase.
					</p>
				</div>

				{/* --- You Need Us If (Strategic Pain Points) --- */}
				<div className="mb-24 grid gap-8 lg:grid-cols-12">
					<Card className="relative overflow-hidden rounded-[2.5rem] bg-slate-900 p-10 text-white shadow-2xl lg:col-span-5">
						<div className="absolute -right-10 -bottom-10 text-blue-500/10">
							<ShoppingCart size={240} />
						</div>
						<CardTitle className="mb-8 flex items-center gap-3 text-3xl font-bold">
							<span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-500 text-sm text-white">
								!
							</span>
							You Need Us If
						</CardTitle>
						<div className="relative z-10 space-y-4">
							{[
								'Your current store is slow, outdated, or losing sales to competitors',
								'High cart abandonment rates are killing your conversion rates',
								'Mobile customers struggle with your desktop-focused design',
								'Managing products and inventory is painful with your current platform',
								'You&apos;re ready to sell online but don&apos;t know where to start',
								'Payment processing feels clunky or customers don&apos;t trust the checkout',
								'Your store can&apos;t scale with growing product catalog or traffic',
								'You need custom features that template themes can&apos;t deliver',
								'Selling on multiple channels but can&apos;t keep inventory synchronized',
								'Product data management across channels is chaotic and error-prone'
							].map((point, i) => (
								<div
									key={i}
									className="group flex items-start gap-3"
								>
									<div className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400 transition-transform group-hover:scale-150" />
									<p className="text-sm leading-relaxed text-slate-300 transition-colors group-hover:text-white">
										{point}
									</p>
								</div>
							))}
						</div>
					</Card>

					{/* --- How We Do It (Process Steps) --- */}
					<div className="flex flex-col justify-center lg:col-span-7 lg:pl-8">
						<h3 className="mb-10 border-b border-slate-100 pb-4 text-3xl font-bold text-slate-900">
							How We Do It
						</h3>
						<div className="grid gap-x-8 gap-y-6 md:grid-cols-2">
							{[
								{
									i: <Target />,
									t: '1. Define E-Commerce Strategy',
									d: 'We assess your needs - product types, volume, business model, technical requirements, multi-channel plans.'
								},
								{
									i: <LayoutGrid />,
									t: '2. Conversion-Focused Design',
									d: 'Clear product presentation, trust signals, intuitive navigation, strategic CTAs optimized for buying, not just browsing.'
								},
								{
									i: <Smartphone />,
									t: '3. Mobile-First Development',
									d: 'Design for mobile first, then scale up to tablets and desktops. Touch-optimized and fast-loading.'
								},
								{
									i: <Zap />,
									t: '4. Streamlined Checkout Experience',
									d: 'Guest checkout, saved payment methods, address autocomplete. Optimized to reduce abandonment.'
								},
								{
									i: <CreditCard />,
									t: '5. Payment & Security Integration',
									d: 'Cards, digital wallets (Apple/Google Pay), BNPL. Secure processing with multiple options.'
								},
								{
									i: <Box />,
									t: '6. Product & Inventory Management',
									d: 'Easy admin for products, variants, and automated stock alerts. Bulk editing and PIM capabilities.'
								},
								{
									i: <Globe />,
									t: '7. Multi-Channel Integration',
									d: 'Integrate with marketplaces and social commerce. Centralized inventory prevents overselling.'
								},
								{
									i: <ShieldCheck />,
									t: '8. Performance Optimization',
									d: 'Aggressive caching and image optimization. Stores load immediately for better SEO.'
								},
								{
									i: <Search />,
									t: '9. SEO & Marketing Integration',
									d: 'Optimized structure, metadata, and structured data. Track and optimize every channel.'
								}
							].map((step, idx) => (
								<Card
									key={idx}
									className="group group flex flex-col gap-2 p-3"
								>
									<div className="flex items-center gap-3">
										<div className="text-blue-600 transition-transform group-hover:scale-110">
											{step.i}
										</div>
										<CardTitle className="text-sm font-bold text-slate-900 group-hover:text-blue-600">
											{step.t}
										</CardTitle>
									</div>
									<CardDescription className="pl-7 text-xs leading-relaxed text-slate-500">
										{step.d}
									</CardDescription>
								</Card>
							))}
						</div>
					</div>
				</div>

				{/* --- What You Get (Value Grid) --- */}

				<div className="mb-16 text-center lg:text-left">
					<h3 className="mb-4 text-4xl font-black">What You Get</h3>
					<div className="h-1.5 w-24 rounded-full bg-white/30" />
				</div>

				<div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
					{[
						{
							t: 'High-converting store design',
							d: 'Every element optimized to move customers toward purchase - trust, clarity, and minimal friction'
						},
						{
							t: 'Secure, trusted checkout',
							d: 'Multiple payment options, SSL security, trust signals that reduce cart abandonment'
						},
						{
							t: 'SEO-ready from launch',
							d: 'Optimized structure, metadata, and content that helps customers find you organically'
						},
						{
							t: 'Conversion Funnel Tracking',
							d: 'See where customers drop off - product pages, cart, checkout. Identify and fix friction points.'
						},
						{
							t: 'Customer Behavior Insights',
							d: 'Browse patterns, search queries, popular categories—understand what customers want.'
						},
						{
							t: 'Real-Time Dashboards',
							d: 'Monitor sales, traffic, and key metrics in real-time—make decisions based on current data.'
						},
						{
							t: 'Scalable infrastructure',
							d: 'Handle traffic spikes during sales and growth without crashes or slowdowns'
						}
					].map((item, i) => (
						<Card
							key={i}
							className="group flex gap-4 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-3"
						>
							<div className="mt-1 shrink-0">
								<CheckCircle2
									size={20}
									className="text-blue-600"
								/>
							</div>
							<CardContent className="p-0">
								<CardTitle className="mb-2 text-lg font-bold group-hover:text-blue-600">
									{item.t}
								</CardTitle>
								<CardDescription className="text-sm leading-relaxed opacity-90">
									{item.d}
								</CardDescription>
							</CardContent>
						</Card>
					))}
				</div>
			</div>
		</div>
	);
}

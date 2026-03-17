import {
	ShoppingBag,
	Zap,
	Puzzle,
	GitMerge,
	LayoutDashboard,
	ShieldCheck,
	RefreshCw,
	Layers,
	CheckCircle2,
	Terminal,
	Network,
	Code
} from 'lucide-react';

import {
	Card,
	CardContent,
	CardDescription,
	CardTitle
} from '@/components/ui/card';

export default function ShopifyDevelopmentPage() {
	return (
		<div className="mt-10 flex min-h-screen items-center justify-center py-20 md:mt-20">
			<div className="flizz-container mx-auto">
				{/* --- Header Section --- */}
				<div className="mb-20 text-center">
					<div className="mb-6 inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-2 text-xs font-bold tracking-widest text-blue-600 uppercase shadow-md">
						<ShoppingBag size={14} /> Shopify App Development
					</div>
					<h2 className="mb-6 text-5xl leading-tight font-black tracking-tight text-slate-900 md:text-7xl">
						Extend Shopify <br />
						<span className="text-blue-600">
							Beyond Its Limits.
						</span>
					</h2>
					<p className="border-blue-200 pl-6 text-xl leading-relaxed text-slate-600">
						Shopify is powerful, but standard themes and apps hit
						limits fast. Custom Shopify apps unlock unique
						functionality tailored to your business - specialized
						workflows, complex pricing rules, advanced inventory
						management, custom checkout experiences. We build native
						Shopify apps that integrate seamlessly with your store,
						automate operations, and deliver capabilities that
						off-the-shelf solutions can't match.
					</p>
				</div>

				{/* --- You Need Us If (The "Why") --- */}
				<div className="mb-24 grid gap-8 lg:grid-cols-12">
					<Card className="flex flex-col rounded-2xl border border-slate-100 bg-white p-10 shadow-xl lg:col-span-4">
						<CardTitle className="mb-8 flex items-center gap-3 text-2xl font-bold text-slate-900">
							<Terminal className="text-blue-600" /> You Need Us
							If
						</CardTitle>
						<div className="grow space-y-4">
							{[
								'Standard Shopify features don&apos;t support your business model',
								'You need unique pricing rules, discounts, or subscription models',
								'Managing inventory across multiple locations or channels is chaos',
								'Your workflow requires automation that existing apps don&apos;t offer',
								'You want custom checkout experiences or post-purchase flows',
								'Integration with external systems (ERP, 3PL, CRM) needs to be seamless',
								'You&apos;re building a unique customer experience competitors can&apos;t replicate',
								'Off-the-shelf apps almost work but miss critical features you need',
								'Selling on multiple channels and need unified management from Shopify'
							].map((point, i) => (
								<div
									key={i}
									className="group flex items-start gap-3 rounded-lg p-2 transition-colors hover:bg-blue-50"
								>
									<CheckCircle2
										size={16}
										className="mt-1 text-blue-400 group-hover:text-blue-600"
									/>
									<p className="text-sm leading-tight text-slate-600 group-hover:text-slate-900">
										{point}
									</p>
								</div>
							))}
						</div>
					</Card>

					{/* --- How We Do It (The Workflow) --- */}
					<Card className="relative overflow-hidden rounded-2xl bg-slate-900 p-10 text-white shadow-2xl lg:col-span-8">
						<div className="absolute top-0 right-0 h-64 w-64 bg-blue-600/10 blur-[80px]"></div>
						<CardTitle className="mb-12 border-b border-white/10 pb-6 text-3xl font-bold">
							How We Do It
						</CardTitle>
						<div className="grid gap-6 md:grid-cols-2">
							{[
								{
									i: <Puzzle />,
									t: '1. Requirements Discovery & Workflow Mapping',
									d: 'We understand your Shopify pain points and operational needs. What manual processes need automation? What features are missing?'
								},
								{
									i: <Network />,
									t: '2. Shopify API Integration Planning',
									d: "Design app architecture using Shopify's APIs—Admin API for backend and Storefront API for customer-facing features."
								},
								{
									i: <Code />,
									t: '3. Custom App Development',
									d: "Build native Shopify apps using Shopify's frameworks. Apps feel integrated, not bolted on—consistent with Shopify's UI."
								},
								{
									i: <LayoutDashboard />,
									t: '4. Admin Dashboard & Controls',
									d: 'Create intuitive admin interfaces within Shopify. Manage app settings and view data within familiar Shopify admin environment.'
								},
								{
									i: <Zap />,
									t: '5. Automation & Workflow Integration',
									d: 'Automate repetitive tasks—inventory syncing, order processing, customer tagging, pricing updates automatically.'
								},
								{
									i: <GitMerge />,
									t: '6. Third-Party System Integration',
									d: 'Connect Shopify with your ERP, warehouse management, accounting software, CRM, marketplaces in real-time.'
								},
								{
									i: <ShieldCheck />,
									t: '7. Testing & Shopify Compliance',
									d: "Rigorous testing across scenarios. Ensure compliance with Shopify's technical requirements and app store guidelines."
								},
								{
									i: <RefreshCw />,
									t: '8. Ongoing Maintenance & Updates',
									d: 'Keep app compatible with Shopify platform updates. Add features as needs evolve. Provide support for any issues.'
								}
							].map((step, idx) => (
								<CardContent
									key={idx}
									className="group border-b border-white/5 p-0 pb-6 last:border-0"
								>
									<div className="mb-2 flex items-center gap-3">
										<span className="text-blue-400 transition-transform group-hover:scale-110">
											{step.i}
										</span>
										<h4 className="text-sm font-bold text-slate-100 transition-colors group-hover:text-blue-300">
											{step.t}
										</h4>
									</div>
									<p className="pl-7 text-xs leading-relaxed text-slate-400">
										{step.d}
									</p>
								</CardContent>
							))}
						</div>
					</Card>
				</div>

				{/* --- What You Get (Value Grid) --- */}
				<div className="border-t border-slate-200 pt-20">
					<div className="mb-16 text-center lg:text-left">
						<h3 className="mb-2 text-4xl font-black text-slate-900">
							What You Get
						</h3>
						<p className="text-sm font-bold tracking-widest text-blue-600 uppercase">
							Enterprise-Grade Extensions
						</p>
					</div>

					<div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
						{[
							{
								t: 'Native Shopify integration',
								d: 'Apps that feel like built-in Shopify features - seamless UI, natural workflows, consistent experience'
							},
							{
								t: 'Automated operations',
								d: 'Eliminate manual tasks - inventory sync, order routing, customer segmentation, pricing updates all automatic'
							},
							{
								t: 'Custom business logic',
								d: 'Unique pricing rules, complex discounts, specialized workflows - exactly how your business operates'
							},
							{
								t: 'Real-time data synchronization',
								d: 'Shopify stays in sync with external systems - ERP, warehouse, CRM, accounting - no manual updates'
							},
							{
								t: 'Multi-channel management',
								d: 'If selling beyond Shopify, centralize control while maintaining presence across platforms'
							},
							{
								t: 'Scalable automation',
								d: 'Handle growing order volume and complexity without adding operational staff'
							},
							{
								t: 'Competitive differentiation',
								d: "Unique capabilities and experiences that competitors using standard Shopify can't match"
							},
							{
								t: 'Reliable performance',
								d: 'Built following Shopify best practices - stable, efficient, no performance impact on store'
							},
							{
								t: 'Future-proof compatibility',
								d: 'Maintained to stay compatible with Shopify platform updates and new features'
							}
						].map((item, i) => (
							<Card
								key={i}
								className="group rounded-2xl border border-slate-100 bg-white p-8 shadow-sm transition-all duration-300 hover:border-blue-500 hover:shadow-2xl"
							>
								<div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
									<Layers size={24} />
								</div>
								<CardTitle className="mb-3 text-lg font-bold text-slate-900 transition-colors group-hover:text-blue-600">
									{item.t}
								</CardTitle>
								<CardDescription className="text-sm leading-relaxed text-slate-500">
									{item.d}
								</CardDescription>
							</Card>
						))}
					</div>
				</div>
			</div>
		</div>
	);
}

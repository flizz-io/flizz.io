import {
	CreditCard,
	ShieldCheck,
	Globe,
	RefreshCw,
	BarChart3,
	Lock,
	Zap,
	DollarSign,
	Wallet,
	FileText,
	Settings,
	Activity
} from 'lucide-react';

import { Card, CardDescription, CardTitle } from '@/components/ui/card';

export default function PaymentIntegrationPage() {
	return (
		<div className="mt-10 flex min-h-screen items-center justify-center py-20 md:mt-20">
			<div className="flizz-container mx-auto">
				{/* --- Header Section --- */}
				<div className="mb-20 text-center">
					<div className="mb-6 inline-flex items-center gap-2 rounded-full bg-blue-600 px-4 py-1.5 text-xs font-bold tracking-widest text-white uppercase shadow-lg shadow-blue-200">
						<CreditCard size={14} /> Payment Integration Services
					</div>
					<h2 className="mb-6 text-5xl leading-[1.1] font-black tracking-tight text-slate-900 md:text-7xl">
						Accept Payments Securely, <br />
						<span className="text-blue-600">
							Globally, Your Way.
						</span>
					</h2>
					<p className="text-xl leading-relaxed text-slate-600 max-md:text-sm">
						Payment processing should be invisible to customers and
						effortless for you. We integrate secure, flexible
						payment solutions that handle everything from simple
						card processing to complex subscription billing,
						multi-currency support, and alternative payment methods.
						Whether you need Stripe, PayPal, custom payment flows,
						or specialized billing logic, we build payment systems
						that just work - reducing failed transactions,
						recovering revenue, and supporting your exact business
						model.
					</p>
				</div>

				{/* --- You Need Us If (Pain Points) --- */}
				<div className="mb-24 grid gap-8 lg:grid-cols-12">
					<Card className="relative overflow-hidden rounded-[2.5rem] border-l-8 border-blue-600 bg-slate-900 p-10 text-white shadow-2xl lg:col-span-5">
						<div className="absolute top-0 right-0 p-8 opacity-10">
							<ShieldCheck size={180} />
						</div>
						<CardTitle className="relative z-10 mb-10 flex items-center gap-3 text-3xl font-bold">
							<span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500 text-white">
								<Activity size={20} />
							</span>
							You Need Us If
						</CardTitle>
						<div className="relative z-10 space-y-5">
							{[
								"Standard payment options don't support your pricing model",
								'You need subscription billing, usage-based pricing, or tiered plans',
								'Failed payments are costing revenue but you have no retry system',
								'International sales require multi-currency and local payment methods',
								'Your billing logic is complex - prorations, credits, custom schedules',
								'Payment flow needs to be embedded seamlessly in your application',
								'You want to reduce transaction fees by optimizing payment routing',
								'Compliance requirements (PCI-DSS, SCA, local regulations) are overwhelming'
							].map((point, i) => (
								<div
									key={i}
									className="group flex items-start gap-4 rounded-2xl border border-transparent p-3 transition-colors hover:border-white/10 hover:bg-white/5"
								>
									<div className="mt-1 h-2 w-2 shrink-0 rounded-full bg-blue-500 group-hover:shadow-[0_0_12px_#3b82f6]" />
									<p className="text-sm leading-relaxed text-slate-300 transition-colors group-hover:text-white">
										{point}
									</p>
								</div>
							))}
						</div>
					</Card>

					{/* --- How We Do It (The Roadmap) --- */}
					<div className="flex flex-col justify-center lg:col-span-7 lg:pl-10">
						<h3 className="mb-12 text-3xl font-black tracking-tight text-slate-900 uppercase">
							How We Do It
						</h3>
						<div className="grid gap-x-8 gap-y-10 md:grid-cols-2">
							{[
								{
									i: <FileText />,
									t: '1. Business Model & Requirements Analysis',
									d: 'Understand your pricing structure - one-time, recurring, usage-based, tiered? Geographic regions served?'
								},
								{
									i: <Settings />,
									t: '2. Payment Gateway Selection & Setup',
									d: 'Choose optimal gateway(s) - Stripe, PayPal, Square, or regional providers. Consider fees and geographic coverage.'
								},
								{
									i: <Lock />,
									t: '3. Secure Payment Flow Development',
									d: 'Build PCI-compliant flows. Never store sensitive card data directly - use tokenization and secure processing.'
								},
								{
									i: <RefreshCw />,
									t: '4. Subscription & Recurring Billing',
									d: 'Implement trials, upgrades, downgrades, pauses, and cancellations. Handle proration automatically.'
								},
								{
									i: <Activity />,
									t: '5. Failed Payment Recovery (Dunning)',
									d: 'Automated retry logic for failed payments. Smart retry schedules based on failure type and sequences.'
								},
								{
									i: <Globe />,
									t: '6. Multi-Currency & International Support',
									d: 'Dynamic currency conversion, local payment methods, and compliance with regional regulations.'
								},
								{
									i: <BarChart3 />,
									t: '7. Payment Analytics & Reconciliation',
									d: 'Dashboards tracking revenue, churn, and LTV. Automated reconciliation with accounting systems.'
								},
								{
									i: <ShieldCheck />,
									t: '8. Testing & Security Compliance',
									d: 'Thorough testing with test cards and sandboxes. Security audits to ensure PCI compliance.'
								}
							].map((step, idx) => (
								<Card
									key={idx}
									className="group relative p-4"
								>
									<div className="mb-3 flex items-center gap-3">
										<span className="text-blue-600 transition-transform duration-300 group-hover:scale-125">
											{step.i}
										</span>
										<CardTitle className="text-sm font-bold text-slate-900 transition-colors group-hover:text-blue-600">
											{step.t}
										</CardTitle>
									</div>
									<CardDescription className="text-xs leading-relaxed text-slate-500">
										{step.d}
									</CardDescription>
								</Card>
							))}
						</div>
					</div>
				</div>

				{/* --- What You Get (Value Proposition Grid) --- */}

				<div className="mb-16 flex flex-col justify-between gap-6 border-b border-white/20 pb-10 md:flex-row md:items-end">
					<div>
						<h3 className="mb-2 text-4xl font-black">
							What You Get
						</h3>
						<p className="font-medium text-blue-500">
							Enterprise-grade payment infrastructure
						</p>
					</div>
					<Zap
						className="hidden animate-pulse text-blue-500 md:block"
						size={40}
					/>
				</div>

				<div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
					{[
						{
							t: 'Secure, PCI-compliant processing',
							d: "Customer payment data handled safely - you're never responsible for storing sensitive information",
							i: <Lock />
						},
						{
							t: 'Multiple payment methods',
							d: 'Credit cards, digital wallets (Apple Pay, Google Pay), bank transfers, buy-now-pay-later options',
							i: <Wallet />
						},
						{
							t: 'Flexible subscription billing',
							d: 'Automated recurring charges, trial periods, plan changes, proration, cancellation handling',
							i: <RefreshCw />
						},
						{
							t: 'Smart payment recovery',
							d: 'Automated retry logic and customer communication that recovers failed payments and reduces churn',
							i: <Activity />
						},
						{
							t: 'Multi-currency support',
							d: 'Accept payments globally in local currencies with automatic conversion and regional methods',
							i: <Globe />
						},
						{
							t: 'Custom billing logic',
							d: 'Usage-based pricing, tiered subscriptions, volume discounts, custom billing schedules',
							i: <DollarSign />
						},
						{
							t: 'Seamless user experience',
							d: 'Payment flows embedded naturally in your application - no jarring redirects or broken experiences',
							i: <Zap />
						},
						{
							t: 'Real-time payment analytics',
							d: 'Revenue tracking, subscription metrics, churn analysis, success rates - insights that drive decisions',
							i: <BarChart3 />
						},
						{
							t: 'Fraud prevention',
							d: 'Built-in fraud detection, 3D Secure authentication, risk scoring - protect your business and customers',
							i: <ShieldCheck />
						}
					].map((item, i) => (
						<Card
							key={i}
							className="group rounded-2xl border border-white/10 bg-white/10 p-8 backdrop-blur-md transition-all duration-500 hover:bg-white hover:text-slate-900"
						>
							<div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-blue-400 text-white transition-colors">
								{item.i}
							</div>
							<CardTitle className="mb-3 text-lg leading-tight font-bold">
								{item.t}
							</CardTitle>
							<CardDescription className="text-sm leading-relaxed opacity-80 group-hover:opacity-100">
								{item.d}
							</CardDescription>
						</Card>
					))}
				</div>
			</div>
		</div>
	);
}

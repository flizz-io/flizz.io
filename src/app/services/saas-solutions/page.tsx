import {
	Layers,
	CreditCard,
	ShieldCheck,
	Share2,
	Server,
	Users,
	BarChart,
	Lock,
	Globe
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardDescription, CardTitle } from '@/components/ui/card';

export default function SaasSolutionsPage() {
	return (
		<div className="mt-10 flex min-h-screen items-center justify-center py-20 md:mt-20">
			<div className="flizz-container mx-auto">
				{/* --- Hero Header --- */}
				<div className="mb-20 grid items-center gap-12 lg:grid-cols-2">
					<div>
						<span className="mb-6 inline-flex items-center gap-2 rounded-full bg-indigo-50 px-4 py-1.5 text-sm font-bold text-indigo-600">
							<span className="relative flex h-2 w-2">
								<span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-indigo-400 opacity-75"></span>
								<span className="relative inline-flex h-2 w-2 rounded-full bg-indigo-600"></span>
							</span>
							SaaS Application Development
						</span>
						<h2 className="mb-6 text-4xl leading-[1.1] font-black tracking-tight md:text-6xl">
							Build Platforms That <br />
							<span className="bg-linear-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
								Scale From Day One.
							</span>
						</h2>
						<p className="max-w-xl text-lg leading-relaxed text-slate-600">
							Building a SaaS platform isn&apos;t just about
							features—it, &apos;s about architecture that handles
							growth, multi-tenancy that keeps data secure,
							billing that actually works, and integrations that
							make your product indispensable. We develop
							cloud-native SaaS applications designed to serve 100
							users today and 100,000 tomorrow without expensive
							rebuilds. From subscription management to
							enterprise-grade security, we handle the complexity
							so you can focus on delivering value to customers.
						</p>
					</div>

					{/* Quick "You Need Us If" Card */}
					<Card className="rounded-[2rem] bg-slate-900 p-8 text-white shadow-2xl lg:rotate-2">
						<CardTitle className="mb-6 flex items-center gap-2 text-xl font-bold">
							<ShieldCheck className="text-indigo-400" /> You Need
							Us If...
						</CardTitle>
						<div className="grid gap-4 text-sm opacity-90">
							{[
								'You want a subscription-based software business',
								'Multiple customers need isolated, secure data',
								'Flexible billing (usage-based, tiered) is a must',
								'Integration with other tools is critical',
								'You need SSO, audit logs, and RBAC',
								'Downtime isn&apos;t an option for your business',
								'Scaling without rebuilding is a priority',
								'Customers need access anywhere, anytime'
							].map((point, i) => (
								<div
									key={i}
									className="flex items-center gap-3 border-b border-white/10 pb-2"
								>
									<div className="h-1.5 w-1.5 rounded-full bg-indigo-400" />
									{point}
								</div>
							))}
						</div>
					</Card>
				</div>

				{/* --- How We Do It (Process Grid) --- */}
				<div className="mb-24">
					<div className="mb-12 flex flex-col items-end justify-between gap-4 md:flex-row">
						<h3 className="text-3xl font-bold">
							Our Development DNA
						</h3>
						<p className="max-w-md text-sm text-slate-500 md:text-right">
							We handle the complexity of enterprise-grade SaaS so
							you can focus on delivering value.
						</p>
					</div>

					<div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
						{[
							{
								icon: <Layers />,
								title: 'Platform Strategy & Architecture',
								desc: 'We map your business model to technical requirements. Multi-tenant vs. single-tenant? What billing model? Which integrations? We design infrastructure that supports your go-to-market strategy.'
							},
							{
								icon: <Lock />,
								title: 'Secure Multi-Tenancy Design',
								desc: 'Complete data isolation between customers. Advanced permissions, role-based access, and enterprise security from day one, not bolted on later.'
							},
							{
								icon: <CreditCard />,
								title: 'Subscription & Billing Integration',
								desc: 'Automated billing with Stripe, Paddle, or custom solutions. Handle trials, upgrades, downgrades, proration, and failed payments automatically. Dunning management reduces churn.'
							},
							{
								icon: <Share2 />,
								title: 'API-First Development',
								desc: 'Every feature accessible via API. Third-party integrations, webhooks, and developer-friendly documentation make your SaaS part of your customers&apos; workflows.'
							},
							{
								icon: <Server />,
								title: 'Scalable Cloud Infrastructure',
								desc: 'Deployed on AWS, Azure, or Google Cloud with auto-scaling, load balancing, and distributed architecture. Performance stays consistent as usage grows.'
							},
							{
								icon: <Users />,
								title: ' User Management & Onboarding',
								desc: 'Team features, invitations, SSO support, and smooth onboarding flows that reduce time-to-value. First-time users become active users fast.'
							},
							{
								icon: <BarChart />,
								title: 'Monitoring & Analytics',
								desc: 'Real-time dashboards for system health, usage metrics, and customer behavior. Identify issues before customers complain and opportunities before competitors notice.'
							}
						].map((step, idx) => (
							<Card
								key={idx}
								className="group rounded-2xl border border-slate-100 bg-slate-50/50 p-8 transition-all hover:border-indigo-200 hover:bg-white hover:shadow-xl"
							>
								<div className="mb-4 inline-block h-12 w-12 rounded-xl bg-white p-3 text-indigo-600 shadow-sm transition-colors group-hover:bg-indigo-600 group-hover:text-white">
									{step.icon}
								</div>
								<CardTitle className="mb-2 text-lg font-bold transition-colors group-hover:text-indigo-600">
									{step.title}
								</CardTitle>
								<CardDescription className="text-sm leading-relaxed text-slate-500">
									{step.desc}
								</CardDescription>
							</Card>
						))}
					</div>
				</div>

				{/* --- What You Get (Value Cards) --- */}
				<Card className="bg-o-600 rounded-[3rem] p-12">
					<h3 className="mb-12 text-center text-3xl font-bold">
						Deliverables & Business Value
					</h3>
					<div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
						{[
							{
								t: 'Enterprise-ready SaaS platform',
								d: 'Multi-tenant architecture with secure data isolation and built-in compliance.'
							},
							{
								t: 'Flexible subscription billing',
								d: 'Automated recurring revenue with trials, upgrades, and smart payment recovery.'
							},
							{
								t: 'Seamless integrations ecosystem',
								d: 'API-first design with pre-built connections to tools your customers already use.'
							},
							{
								t: 'Scalable cloud infrastructure',
								d: 'Auto-scaling system that handles traffic spikes and growth without manual effort.'
							},
							{
								t: 'Advanced user management',
								d: 'Teams, roles, permissions, SSO, and onboarding flows that reduce support workload.'
							},
							{
								t: 'Reliable uptime and performance',
								d: 'Built-in monitoring, redundancy, and optimization for consistent experience at scale.'
							},
							{
								t: 'Data-driven product insights',
								d: 'Analytics on usage, feature adoption, and customer behavior to guide your roadmap.'
							},
							{
								t: 'Security and compliance ready',
								d: 'SOC 2, GDPR, and HIPAA considerations built into the architecture from day one.'
							},
							{
								t: 'Clear technical documentation',
								d: 'Comprehensive API docs, integration guides, and admin documentation for teams and users.'
							}
						].map((item, i) => (
							<div
								key={i}
								className="flex gap-4 rounded-xl p-4"
							>
								<div className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center">
									<Globe size={12} />
								</div>
								<div>
									<CardTitle className="mb-1 font-bold">
										{item.t}
									</CardTitle>
									<CardDescription className="text-xs leading-relaxed">
										{item.d}
									</CardDescription>
								</div>
							</div>
						))}
					</div>

					<div className="mt-12 flex flex-col items-center justify-between gap-6 border-t pt-10 md:flex-row">
						<p className="text-center text-sm md:text-left">
							*All platforms include clear technical documentation
							for teams and customers.
						</p>
						<Button className="h-12 bg-blue-500">
							Start Building Your SaaS
						</Button>
					</div>
				</Card>
			</div>
		</div>
	);
}

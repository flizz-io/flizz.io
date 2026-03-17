import {
	Settings,
	PenTool,
	MousePointer2,
	GitMerge,
	ShieldCheck,
	GraduationCap,
	Code2,
	Users2,
	Cpu
} from 'lucide-react';

import { Card, CardDescription, CardTitle } from '@/components/ui/card';

export default function CustomSoftwarePage() {
	return (
		<div className="mt-10 flex min-h-screen items-center justify-center py-20 md:mt-20">
			<div className="flizz-container mx-auto">
				{/* --- Header Section --- */}
				<div className="mb-20 text-center">
					<div className="mb-6 flex items-center justify-center gap-3">
						<div className="h-1 w-12 bg-blue-600"></div>
						<span className="text-sm font-bold tracking-widest text-blue-600 uppercase">
							Custom Software Development
						</span>
					</div>
					<h2 className="mb-8 text-5xl font-black tracking-tight text-slate-900 md:text-6xl">
						Software Built Around Your Business, <br />
						<span className="text-blue-600">
							Not the Other Way Around.
						</span>
					</h2>
					<p className="text-xl leading-relaxed text-slate-600 max-md:text-sm">
						Off-the-shelf software forces you to adapt your
						processes to someone else&apos; vision. Custom software
						does exactly what you need - no more, no less. We build
						web applications, internal tools, and business systems
						tailored to your unique workflows, requirements, and
						competitive strategy. Whether you need specialized
						functionality, complex integrations, or a solution that
						becomes your competitive advantage, we deliver software
						that fits your business like a glove.
					</p>
				</div>

				{/* --- "You Need Us If" Section --- */}
				<div className="mb-24 grid gap-8 lg:grid-cols-12">
					<Card className="rounded-3xl bg-blue-600 p-10 text-white shadow-xl lg:col-span-4">
						<CardTitle className="mb-8 text-3xl leading-tight font-bold">
							You Need Us If...
						</CardTitle>
						<ul className="space-y-6">
							{[
								'Generic tools force workarounds that slow your team down',
								"Your competitive advantage requires capabilities off-the-shelf software can't provide",
								"You're paying for features you don't use while missing ones you desperately need",
								'Integration between multiple tools creates manual work and data silos',
								'Compliance or industry requirements demand specialized functionality',
								"Your business model is unique and existing software doesn't support it",
								'You want technology that differentiates you, not commoditizes you',
								'Licensing costs for commercial software are eating into margins'
							].map((point, i) => (
								<li
									key={i}
									className="flex items-start gap-3 text-sm font-medium text-blue-50"
								>
									<div className="mt-1 h-2 w-2 shrink-0 rounded-full bg-blue-300" />
									{point}
								</li>
							))}
						</ul>
					</Card>

					{/* --- "How We Do It" Section (Grid) --- */}
					<div className="lg:col-span-8">
						<div className="mb-10 flex items-center justify-between">
							<h3 className="text-3xl font-bold text-slate-900">
								How We Do It
							</h3>
							<Cpu
								className="text-slate-200"
								size={48}
							/>
						</div>
						<div className="grid gap-4 md:grid-cols-2">
							{[
								{
									icon: <Settings />,
									title: '1. Deep Discovery & Requirements Analysis',
									desc: 'We immerse ourselves in your business. How do teams work? What are the pain points? What processes are manual? What data needs to flow where? We document requirements with precision.'
								},
								{
									icon: <PenTool />,
									title: '2. Custom Architecture Design',
									desc: 'We design systems around your needs - database schema, user flows, integrations, security model. Architecture decisions align with both current operations and future growth.'
								},
								{
									icon: <MousePointer2 />,
									title: '3. User-Centered Interface Design',
									desc: "Custom doesn't mean clunky. We design intuitive interfaces your team will actually want to use. Workflows match how people think, reducing training time and adoption friction."
								},
								{
									icon: <Code2 />,
									title: '4. Agile Development with Regular Demos',
									desc: "Build in iterative sprints. You see working software every 2 weeks, provide feedback, and we adjust. No big reveal at the end - you're involved throughout."
								},
								{
									icon: <GitMerge />,
									title: '5. Integration with Existing Systems',
									desc: "Connect your new software with CRM, ERP, accounting, marketing tools, databases - whatever you're already using. Data flows automatically, eliminating manual entry."
								},
								{
									icon: <ShieldCheck />,
									title: '6. Testing, Security, & Performance',
									desc: 'Rigorous QA, security audits, and performance optimization before launch. We ensure reliability, protect sensitive data, and optimize for speed.'
								},
								{
									icon: <GraduationCap />,
									title: '7. Training, Documentation & Handoff',
									desc: 'Your team gets comprehensive training and documentation. You understand how everything works and can make changes independently if needed.'
								}
							].map((step, idx) => (
								<Card
									key={idx}
									className="group rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:border-blue-500 hover:shadow-lg"
								>
									<div className="mb-4 text-blue-600 transition-transform group-hover:scale-110">
										{step.icon}
									</div>
									<CardTitle className="mb-3 font-bold text-slate-900">
										{step.title}
									</CardTitle>
									<CardDescription className="text-sm leading-relaxed text-slate-500">
										{step.desc}
									</CardDescription>
								</Card>
							))}
						</div>
					</div>
				</div>

				{/* --- "What You Get" Section (Grid) --- */}
				<div className="border-t border-slate-200 pt-20">
					<div className="mb-16 text-center">
						<h3 className="mb-4 text-4xl font-bold text-slate-900">
							What You Get
						</h3>
						<div className="mx-auto h-1.5 w-24 rounded-full bg-blue-600"></div>
					</div>

					<div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
						{[
							{
								t: 'Software that fits your exact workflow',
								d: 'Built around how your business operates, not forcing you into rigid templates'
							},
							{
								t: 'Competitive differentiation',
								d: "Unique capabilities that off-the-shelf tools can't replicate - your advantage, not everyone's"
							},
							{
								t: 'Unified data and processes',
								d: 'Integrations eliminate silos and manual transfers between systems'
							},
							{
								t: 'Complete ownership and control',
								d: 'Your code, your infrastructure, your data. Modify anytime, no vendor lock-in'
							},
							{
								t: 'Scalable and maintainable codebase',
								d: 'Clean, documented code built with modern frameworks - easy to extend and update'
							},
							{
								t: 'Intuitive user experience',
								d: "Interfaces designed for your team's mental models, not generic assumptions"
							},
							{
								t: 'Cost efficiency over time',
								d: 'No per-user licensing fees that grow with your team. Own it outright'
							},
							{
								t: 'Security tailored to your needs',
								d: 'Compliance, access control, and data protection built for your industry requirements'
							},
							{
								t: 'Long-term technical partnership',
								d: "We don't disappear after launch. Ongoing support, updates, and enhancements available"
							}
						].map((item, i) => (
							<Card
								key={i}
								className="flex items-start gap-4 rounded-xl border border-transparent bg-white p-6 shadow-sm transition-colors hover:border-blue-500"
							>
								<div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
									<Users2 size={20} />
								</div>
								<div>
									<CardTitle className="mb-2 leading-snug font-bold text-slate-900">
										{item.t}
									</CardTitle>
									<CardDescription className="text-sm leading-relaxed text-slate-500">
										{item.d}
									</CardDescription>
								</div>
							</Card>
						))}
					</div>
				</div>
			</div>
		</div>
	);
}

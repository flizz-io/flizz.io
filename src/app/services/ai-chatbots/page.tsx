import {
	MessageSquare,
	Clock,
	Target,
	Zap,
	Globe,
	BarChart,
	ShieldCheck,
	Headphones,
	HeartHandshake,
	Map,
	Database,
	BrainCircuit,
	GitMerge,
	Settings,
	MessageCircleCode,
	TrendingUp,
	CheckCircle
} from 'lucide-react';

import {
	Card,
	CardContent,
	CardDescription,
	CardTitle
} from '@/components/ui/card';

export default function AIChatbotsPage() {
	return (
		<div className="mt-10 flex min-h-screen items-center justify-center py-20 md:mt-20">
			<div className="flizz-container mx-auto">
				{/* --- Header Section --- */}
				<div className="mb-20 text-center">
					<div className="mb-6 inline-flex items-center gap-2 rounded-full bg-blue-600 px-4 py-1.5 text-xs font-bold tracking-widest text-white uppercase shadow-lg shadow-blue-200">
						<MessageSquare size={14} /> Chatbots & Conversational AI
					</div>
					<h2 className="mb-6 text-5xl font-black tracking-tight text-slate-900 md:text-7xl">
						24/7 Support Without <br />
						<span className="text-blue-600">24/7 Staff.</span>
					</h2>
					<p className="text-xl leading-relaxed text-slate-600 max-sm:text-sm">
						Modern customers expect instant responses - day or
						night, weekend or holiday. Intelligent chatbots handle
						inquiries, qualify leads, provide support, and guide
						users through complex processes without human
						intervention. We build conversational AI that
						understands context, answers accurately, and escalates
						smoothly to humans when needed. Reduce support burden,
						increase response speed, and deliver better customer
						experiences without expanding your team.
					</p>
				</div>

				{/* --- You Need Us If (Pain Points) --- */}
				<div className="mb-24 grid gap-8 lg:grid-cols-3">
					<div className="relative flex flex-col justify-between overflow-hidden rounded-[2rem] bg-blue-600 p-10 text-white shadow-xl lg:col-span-1">
						<div className="absolute -top-4 -right-4 opacity-10">
							<MessageSquare size={150} />
						</div>
						<div className="relative z-10">
							<h3 className="mb-10 text-3xl leading-tight font-bold underline decoration-blue-300 underline-offset-8">
								You Need Us If...
							</h3>
							<ul className="space-y-5">
								{[
									'Support tickets overwhelm your team with repetitive questions',
									"Customers expect instant responses but you can't staff 24/7",
									'Lead qualification takes time away from closing deals',
									"Users abandon because they can't get quick answers",
									'Scaling support means hiring proportionally - expensive and slow',
									'Simple questions consume time that could go to complex issues',
									"Different time zones mean someone's always waiting for responses",
									'Onboarding new users requires too much hand-holding'
								].map((point, i) => (
									<li
										key={i}
										className="flex items-start gap-3 text-sm font-medium"
									>
										<div className="mt-1 h-2 w-2 shrink-0 rounded-full bg-blue-200 shadow-[0_0_10px_#fff]" />
										{point}
									</li>
								))}
							</ul>
						</div>
					</div>

					{/* --- How We Do It (Process Grid) --- */}
					<div className="lg:col-span-2">
						<h3 className="mb-10 text-3xl font-bold text-slate-900">
							How We Do It
						</h3>
						<div className="grid gap-6 md:grid-cols-2">
							{[
								{
									i: <Map />,
									t: '1. Use Case Definition & Conversation Mapping',
									d: 'Identify what chatbot should handle - support FAQs, lead qualification, order tracking, appointment booking? Map conversation flows for each scenario.'
								},
								{
									i: <Database />,
									t: '2. Knowledge Base Preparation',
									d: 'Compile FAQs, support docs, product information, policies. Everything the chatbot needs to answer accurately. Organize and structure for AI training.'
								},
								{
									i: <BrainCircuit />,
									t: '3. Natural Language Training',
									d: 'Train AI on your specific content, terminology, and brand voice. The chatbot understands questions asked different ways and responds in your tone.'
								},
								{
									i: <MessageCircleCode />,
									t: '4. Multi-Intent Conversation Design',
									d: 'Handle complex conversations where users ask multiple things. Context awareness lets chatbot follow conversation threads naturally.'
								},
								{
									i: <GitMerge />,
									t: '5. Smart Escalation Logic',
									d: 'Define when and how to hand off to humans - complex questions, frustrated users, high-value opportunities. Smooth transitions with full context passed to agents.'
								},
								{
									i: <Settings />,
									t: '6. Integration with Your Systems',
									d: 'Connect chatbot to CRM, helpdesk, knowledge base, order systems. Pull real-time data to answer user-specific questions (e.g.: account status, order tracking).'
								},
								{
									i: <TrendingUp />,
									t: '7. Continuous Learning & Optimization',
									d: 'Monitor conversations to identify gaps, new questions, and improvement opportunities. Regularly update training to handle evolving needs.'
								}
							].map((step, idx) => (
								<Card
									key={idx}
									className="group rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:border-blue-500 hover:shadow-lg"
								>
									<div className="mb-4 inline-block text-blue-600 transition-transform group-hover:scale-110">
										{step.i}
									</div>
									<CardTitle className="mb-2 leading-snug font-bold text-slate-900">
										{step.t}
									</CardTitle>
									<CardDescription className="text-xs leading-relaxed text-slate-500">
										{step.d}
									</CardDescription>
								</Card>
							))}
						</div>
					</div>
				</div>

				{/* --- What You Get (The Deliverables) --- */}
				<div className="border-t border-slate-200 pt-20">
					<div className="mb-16 text-center">
						<h3 className="mb-2 text-4xl font-black text-slate-900">
							What You Get
						</h3>
						<p className="text-sm font-bold tracking-[0.2em] text-blue-600 uppercase">
							Instant Solutions. Zero Wait Time.
						</p>
					</div>

					<div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
						{[
							{
								icon: <Clock />,
								t: '24/7 instant customer support',
								d: 'Always-on assistance—customers get answers immediately, any time of day'
							},
							{
								icon: <ShieldCheck />,
								t: 'Reduced support ticket volume',
								d: 'Handle 60-80% of common inquiries automatically—team focuses on complex issues'
							},
							{
								icon: <Target />,
								t: 'Faster lead qualification',
								d: 'Chatbot asks qualifying questions, gathers information, schedules meetings—sales team gets warm, ready leads'
							},
							{
								icon: <HeartHandshake />,
								t: 'Better customer experience',
								d: 'No wait times, no "let me check and get back to you"—instant, accurate answers'
							},
							{
								icon: <Globe />,
								t: 'Multilingual support',
								d: 'Serve global customers in their language without hiring multilingual staff'
							},
							{
								icon: <Zap />,
								t: 'Scalable without headcount',
								d: 'Handle 10x conversation volume without adding support agents—automation scales effortlessly'
							},
							{
								icon: <CheckCircle />,
								t: 'Consistent answers every time',
								d: 'No variation in quality or accuracy—every user gets correct, helpful responses'
							},
							{
								icon: <Headphones />,
								t: 'Lower support costs',
								d: 'Reduce cost-per-ticket dramatically—chatbot handles volume at fraction of human agent cost'
							},
							{
								icon: <BarChart />,
								t: 'Conversation insights',
								d: 'Analytics reveal common questions, pain points, and opportunities to improve products or content'
							}
						].map((item, i) => (
							<Card
								key={i}
								className="flex gap-4 rounded-xl border border-transparent p-4 transition-all duration-300 hover:-translate-y-2 hover:border-blue-100 hover:bg-white hover:shadow-md"
							>
								<div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
									{item.icon}
								</div>
								<CardContent className="p-0">
									<CardTitle className="mb-1 font-bold text-slate-900">
										{item.t}
									</CardTitle>
									<CardDescription className="text-sm leading-relaxed text-slate-500">
										{item.d}
									</CardDescription>
								</CardContent>
							</Card>
						))}
					</div>
				</div>
			</div>
		</div>
	);
}

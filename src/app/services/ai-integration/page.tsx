import {
	BrainCircuit,
	Target,
	Database,
	Cpu,
	SearchCode,
	LineChart,
	Users,
	Sparkles,
	CheckCircle2,
	ArrowUpRight
} from 'lucide-react';

import { Card, CardDescription, CardTitle } from '@/components/ui/card';

export default function AIIntegrationPage() {
	return (
		<div className="mt-10 flex min-h-screen items-center justify-center py-20 md:mt-20">
			<div className="flizz-container mx-auto">
				{/* --- Header Section --- */}
				<div className="mb-20 grid place-items-center">
					<div>
						<div className="mx-auto mb-6 flex w-fit rounded-full border border-blue-500/20 bg-blue-100 px-4 py-1.5 text-xs font-bold tracking-[0.2em] text-blue-500 uppercase">
							<Sparkles size={14} /> AI Integration
						</div>
						<h2 className="mb-8 text-5xl leading-[1.1] font-black tracking-tight md:text-7xl">
							Intelligence That <br />
							<span className="text-blue-600">
								Actually Works.
							</span>
						</h2>
					</div>

					<p className="text-center text-lg leading-relaxed text-slate-500 max-sm:text-sm">
						AI hype is everywhere, but practical business value is
						rare. We cut through the noise to build AI solutions
						that solve real problems. Trained on your data, embedded
						in your workflows, delivering measurable ROI. Whether
						you need intelligent features in your product, automated
						decision-making in operations, or predictive
						capabilities that give you an edge, we integrate AI that
						works for you, not against you.{' '}
						<span className="font-semibold">
							No science experiments, just results.
						</span>
					</p>
				</div>

				{/* --- You Need Us If (The Strategic Pain Points) --- */}
				<div className="mb-24 grid gap-8 lg:grid-cols-3">
					<Card className="p-6 lg:col-span-1">
						<CardTitle className="mb-8 flex items-center gap-3 text-2xl font-bold">
							<Target className="text-blue-400" /> You Need Us
							If...
						</CardTitle>
						<ul className="space-y-5">
							{[
								'Your product needs intelligent features to stay competitive',
								"Competitors are using AI and you're falling behind",
								'You have data sitting unused that could drive insights and automation',
								"Manual analysis and decision-making can't keep up with data volume",
								'You want to add smart recommendations, predictions, or personalization',
								"Generic AI tools don't understand your domain or business context",
								'You need AI that integrates with existing systems, not standalone toys',
								"You want practical ROI, not impressive demos that don't ship"
							].map((point, i) => (
								<li
									key={i}
									className="flex items-start gap-3 text-sm leading-snug text-slate-500"
								>
									<div className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
									{point}
								</li>
							))}
						</ul>
					</Card>

					{/* --- How We Do It (The Tech Roadmap) --- */}
					<div className="lg:col-span-2">
						<h3 className="mb-10 text-3xl font-bold">
							How We Do It
						</h3>
						<div className="grid gap-6 sm:grid-cols-2">
							{[
								{
									icon: <BrainCircuit />,
									title: '1. Business Problem Assessment',
									desc: 'We start with your challenge, not the technology. AI is the solution, not the starting point.'
								},
								{
									icon: <Database />,
									title: '2. Data Audit & Preparation',
									desc: 'We evaluate quality and accessibility. Clean, prepare, and structure data for training.'
								},
								{
									icon: <Cpu />,
									title: '3. Model Selection & Custom Training',
									desc: 'Fine-tune models (GPT, Claude, etc.) or build custom ML models trained on your domain.'
								},
								{
									icon: <SearchCode />,
									title: '4. Integration Architecture Design',
									desc: 'Design how AI fits into existing systems—API connections, fallback mechanisms, and more.'
								},
								{
									icon: <CheckCircle2 />,
									title: '5. Testing & Validation',
									desc: 'Rigorous accuracy testing and A/B testing against non-AI alternatives to prove value.'
								},
								{
									icon: <LineChart />,
									title: '6. Deployment & Monitoring',
									desc: 'Track accuracy, performance, and impact. Continuous learning loops improve models over time.'
								},
								{
									icon: <Users />,
									title: '7. Human-in-the-Loop Design',
									desc: "AI augments decisions, doesn't replace judgment. Clear escalation paths for edge cases."
								}
							].map((step, idx) => (
								<Card
									key={idx}
									className="group rounded-2xl border border-white/10 bg-white/5 p-6 transition-all duration-500 hover:-translate-y-2 hover:border-blue-500/50 hover:bg-white/10"
								>
									<div className="mb-4 text-blue-400 transition-transform group-hover:scale-110">
										{step.icon}
									</div>
									<CardTitle className="mb-2 font-bold text-slate-200 transition-colors group-hover:text-blue-300">
										{step.title}
									</CardTitle>
									<CardDescription className="text-xs leading-relaxed text-slate-500">
										{step.desc}
									</CardDescription>
								</Card>
							))}
						</div>
					</div>
				</div>

				{/* --- What You Get (The Outcome Grid) --- */}

				<div className="mb-16">
					<h3 className="mb-4 text-4xl font-black">What You Get</h3>
					<p className="text-sm font-medium tracking-wide text-blue-300 uppercase">
						Tangible Value, Not Just Algorithms
					</p>
				</div>

				<div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
					{[
						{
							t: 'AI trained on your specific data',
							d: 'Models that understand your domain, terminology, and business context.'
						},
						{
							t: 'Seamless system integration',
							d: 'Embedded in existing workflows - no disruptive platform changes.'
						},
						{
							t: 'Measurable business impact',
							d: 'Clear ROI metrics - time saved, revenue increased, costs reduced.'
						},
						{
							t: 'Intelligent product features',
							d: 'Predictive analytics and personalization that increases retention.'
						},
						{
							t: 'Automated decision-making',
							d: 'AI handles routine decisions at scale while humans focus on strategy.'
						},
						{
							t: 'Continuous improvement',
							d: 'Models that learn from new data and get smarter over time.'
						},
						{
							t: 'Confidence and transparency',
							d: 'Understand why AI makes recommendations - not black box magic.'
						},
						{
							t: 'Scalable intelligence',
							d: 'Handles growing data volume without proportional cost increases.'
						}
					].map((item, i) => (
						<Card
							key={i}
							className="group flex flex-col justify-between rounded-2xl p-6 transition-all duration-500 hover:-translate-y-2"
						>
							<div>
								<CardTitle className="mb-3 leading-tight font-bold group-hover:text-blue-500">
									{item.t}
								</CardTitle>
								<CardDescription className="text-xs leading-relaxed">
									{item.d}
								</CardDescription>
							</div>
							<ArrowUpRight
								className="mt-4 self-end text-blue-600 opacity-50"
								size={16}
							/>
						</Card>
					))}
				</div>
			</div>
		</div>
	);
}

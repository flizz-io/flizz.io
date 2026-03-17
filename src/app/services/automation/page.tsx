import {
	Repeat,
	Zap,
	Search,
	Route,
	Code,
	PlayCircle,
	BarChart3,
	Clock,
	CheckCircle,
	TrendingUp,
	Cpu,
	Smile,
	GraduationCap,
	Database
} from 'lucide-react';

import { Card, CardDescription, CardTitle } from '@/components/ui/card';

export default function AutomationPage() {
	return (
		<div className="mt-10 flex min-h-screen items-center justify-center py-20 md:mt-20">
			<div className="flizz-container mx-auto">
				{/* --- Header Section --- */}
				<div className="mb-20 max-w-4xl">
					<div className="mb-6 inline-flex items-center gap-2 rounded-lg border border-blue-200 bg-blue-100 px-3 py-1 text-sm font-bold text-blue-700">
						<Cpu size={16} /> Intelligent Automation
					</div>
					<h2 className="mb-6 text-5xl font-black tracking-tight text-slate-900 md:text-7xl">
						Free Your Team from <br />
						<span className="text-blue-600">Repetitive Work.</span>
					</h2>
					<p className="text-xl leading-relaxed text-slate-600">
						Your team shouldn&apos;t spend time on tasks software
						can handle better, faster, and 24/7. Intelligent
						automation eliminates repetitive work - data entry,
						document processing, report generation, routine
						decisions, freeing humans for strategy, creativity, and
						growth. We identify bottlenecks in your operations,
						design automation that handles the routine, and deliver
						systems that work reliably without constant supervision.
						<span className="font-semibold text-slate-900 underline decoration-blue-400 decoration-4 underline-offset-4">
							{' '}
							More output, fewer errors, happier teams.
						</span>
					</p>
				</div>

				{/* --- You Need Us If (Pain Points) --- */}
				<div className="mb-24 grid gap-8 lg:grid-cols-2">
					<Card className="rounded-[2.5rem] border-b-8 border-blue-600 bg-slate-900 p-10 text-white shadow-2xl">
						<CardTitle className="mb-8 flex items-center gap-3 text-2xl font-bold">
							<span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-500 text-sm font-black text-white">
								!
							</span>
							You Need Us If
						</CardTitle>
						<div className="space-y-4">
							{[
								'Your team spends hours on repetitive, manual tasks daily',
								'Data entry errors cost time, money, or customer trust',
								'Processes that should take minutes take hours or days',
								'You&apore hiring people to do work that software should handle',
								'Scaling operations means hiring proportionally - you can&apot scale efficiently',
								'Reports and analysis are always outdated by the time they&apore ready',
								'Critical processes depend on individuals - vacation or turnover creates chaos',
								'You know things could be faster but don&apot know where to start'
							].map((point, i) => (
								<div
									key={i}
									className="group flex items-start gap-4 border-l-2 border-white/10 py-1 pl-6 transition-colors hover:border-blue-500"
								>
									<p className="text-sm leading-relaxed text-slate-300 transition-colors group-hover:text-white">
										{point}
									</p>
								</div>
							))}
						</div>
					</Card>

					{/* --- How We Do It (The Process Flow) --- */}
					<div className="flex flex-col justify-center">
						<h3 className="mb-10 px-4 text-3xl font-bold text-slate-900">
							How We Do It
						</h3>
						<div className="space-y-6">
							{[
								{
									i: <Search />,
									t: '1. Process Audit & Bottleneck Identification',
									d: 'We map your workflows end-to-end. Where do humans do repetitive work? Where do processes slow down? Where do errors happen? We quantify time spent and identify high-impact automation opportunities.'
								},
								{
									i: <TrendingUp />,
									t: '2. Automation Roadmap & ROI Analysis',
									d: 'Prioritize automations by impact and complexity. Quick wins that save hours weekly come first. Complex automations with longer payback follow. Clear ROI projections for each initiative.'
								},
								{
									i: <Route />,
									t: '3. Intelligent Automation Design',
									d: 'Design workflows that handle routine cases automatically while escalating exceptions to humans. Error handling, validation rules, and approval triggers ensure reliability.'
								},
								{
									i: <Code />,
									t: '4. Technology Selection',
									d: 'Choose the right automation approach - RPA for legacy systems, API integrations for modern tools, custom scripts for specific tasks, AI for decisions that need intelligence.'
								},
								{
									i: <PlayCircle />,
									t: '5. Build & Test Automation',
									d: 'Develop automation with extensive testing. Handle edge cases, validate outputs, ensure error recovery. Automation must be reliable, not just fast.'
								},
								{
									i: <GraduationCap />,
									t: '6. Gradual Rollout & Training',
									d: 'Deploy automation in phases. Train teams on new workflows. Monitor performance closely. Adjust based on real-world usage before full-scale deployment.'
								},
								{
									i: <BarChart3 />,
									t: '7. Monitoring & Continuous Optimization',
									d: 'Dashboards track automation performance - tasks processed, time saved, error rates. Identify opportunities to expand automation as processes evolve.'
								}
							].map((step, idx) => (
								<Card
									key={idx}
									className="group flex gap-4 rounded-xl p-4 transition-all hover:bg-blue-50/50"
								>
									<div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
										{step.i}
									</div>
									<div>
										<CardTitle className="font-bold text-slate-900 transition-colors group-hover:text-blue-700">
											{step.t}
										</CardTitle>
										<CardDescription className="text-xs leading-relaxed text-slate-500">
											{step.d}
										</CardDescription>
									</div>
								</Card>
							))}
						</div>
					</div>
				</div>

				{/* --- What You Get (Value Grid) --- */}
				<div className="border-t border-slate-100 pt-20">
					<div className="mb-16 text-center">
						<h3 className="mb-2 text-4xl font-black text-slate-900">
							What You Get
						</h3>
						<p className="text-sm font-bold tracking-[0.2em] text-blue-600 uppercase">
							Tangible Business ROI
						</p>
					</div>

					<div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
						{[
							{
								icon: <Clock />,
								t: 'Hours saved daily across your team',
								d: 'Repetitive tasks handled automatically - data entry, transfers, routine processing eliminated'
							},
							{
								icon: <Zap />,
								t: 'Multiplied productivity',
								d: 'Same team accomplishes more without working harder - technology does the heavy lifting'
							},
							{
								icon: <CheckCircle />,
								t: 'Consistent accuracy',
								d: 'Automated processes don&apos;t make typos or skip steps - reliable output every time'
							},
							{
								icon: <Repeat />,
								t: '24/7 operations',
								d: 'Automation works around the clock - processes that took days now complete overnight'
							},
							{
								icon: <TrendingUp />,
								t: 'Scalable operations',
								d: 'Handle 10x volume without 10x headcount - automation scales effortlessly'
							},
							{
								icon: <Zap />,
								t: 'Faster turnaround times',
								d: 'Processes that took hours or days now complete in minutes - speed becomes your advantage'
							},
							{
								icon: <BarChart3 />,
								t: 'Reduced operational costs',
								d: 'Lower labor costs for routine work - invest savings in strategic initiatives'
							},
							{
								icon: <Smile />,
								t: 'Employee satisfaction',
								d: 'Teams focus on meaningful work, not soul-crushing repetition - better retention and morale'
							},
							{
								icon: <Database />,
								t: 'Real-time data and reporting',
								d: 'Automated data collection and analysis - insights available instantly, not days later'
							}
						].map((item, i) => (
							<Card
								key={i}
								className="group rounded-3xl border border-slate-100 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 hover:shadow-2xl"
							>
								<div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 transition-all duration-300 group-hover:rotate-10 group-hover:bg-blue-600 group-hover:text-white">
									{item.icon}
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

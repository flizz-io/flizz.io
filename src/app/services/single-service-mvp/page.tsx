import {
	Rocket,
	Clock,
	BarChart3,
	ShieldCheck,
	Zap,
	Lightbulb,
	Target,
	MousePointer2,
	Code2,
	Users,
	LineChart
} from 'lucide-react';

import {
	Card,
	CardContent,
	CardDescription,
	CardTitle
} from '@/components/ui/card';

export default function SingleServiceMvpPage() {
	return (
		<div className="lex mt-10 min-h-screen items-center justify-center py-20 md:mt-20">
			<div className="flizz-container mx-auto">
				<div className="relative mb-24 text-center">
					<span className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-1.5 text-sm font-bold tracking-wide text-blue-600 uppercase">
						<Rocket size={16} /> MVP Development
					</span>

					<h2 className="mb-8 text-5xl font-black tracking-tight text-slate-900 md:text-7xl">
						Validate Fast. Build Smart. <br />
						<span className="text-blue-600 italic">
							Scale When Ready.
						</span>
					</h2>

					<p className="text-xl leading-relaxed text-slate-600 max-md:text-sm">
						Great ideas need proof, not perfection. An MVP gets your
						concept into users&apos; hands quickly - testing
						assumptions, gathering real feedback, and proving market
						fit before you invest heavily. We build functional MVPs
						in 4-8 weeks that validate your riskiest hypotheses
						first, giving you the clarity to pivot or scale with
						confidence. No bloat, no waste! Just the essential
						features that prove your concept works.
					</p>
				</div>

				<div className="mb-32 grid gap-8 lg:grid-cols-12">
					{/* You Need Us If... (Dark Card) */}
					<Card className="relative overflow-hidden rounded-[3rem] border-none bg-slate-900 p-10 text-white shadow-2xl lg:col-span-5">
						<div className="pointer-events-none absolute top-0 right-0 p-8 opacity-10">
							<Lightbulb size={180} />
						</div>
						<CardTitle className="relative z-10 mb-10 flex items-center gap-4 text-3xl font-black">
							<span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 shadow-lg shadow-blue-500/20">
								<ShieldCheck
									className="text-white"
									size={24}
								/>
							</span>
							You Need Us If...
						</CardTitle>
						<CardContent className="relative z-10 space-y-4 p-0">
							{[
								'You have a product idea but aren&apos;t sure if people will actually use it',
								'Investors or stakeholders want to see traction before committing resources',
								'You&apos;re worried about building the wrong thing and wasting time and money',
								'Your market moves fast and you need to launch before competitors do',
								'You want to test multiple approaches quickly before choosing the best path',
								'You need real user feedback, not assumptions, to guide your product roadmap',
								'Budget is tight and you want to prove value before full-scale investment'
							].map((item, index) => (
								<li
									key={index}
									className="group flex items-start gap-4 rounded-2xl p-3 transition-colors hover:bg-white/5"
								>
									<div className="mt-1 h-2 w-2 shrink-0 rounded-full bg-blue-500 shadow-[0_0_10px_#3b82f6] transition-transform group-hover:scale-150" />
									<span className="text-sm leading-relaxed font-medium text-slate-300 transition-colors group-hover:text-white">
										{item}
									</span>
								</li>
							))}
						</CardContent>
					</Card>

					{/* What You Get (Value Grid) */}
					<div className="flex flex-col justify-center lg:col-span-7">
						<div className="mb-10 pl-4">
							<h3 className="text-3xl font-black text-slate-900">
								What You Get
							</h3>
							<p className="text-xs font-bold tracking-widest text-blue-600 uppercase">
								Tangible Value from Day One
							</p>
						</div>
						<div className="grid gap-6 sm:grid-cols-2">
							{[
								{
									icon: <Clock />,
									t: 'A working product in 4-8 weeks',
									d: 'Functional MVP that real users can test, not just mockups or demos'
								},
								{
									icon: <Target />,
									t: 'Validated core assumptions',
									d: 'Know if your idea solves a real problem people will pay for'
								},
								{
									icon: <BarChart3 />,
									t: 'Real user feedback and data',
									d: 'Usage metrics, user interviews, and behavioral insights guide next steps'
								},
								{
									icon: <Zap />,
									t: 'Scalable technical foundation',
									d: 'Clean architecture ready to grow - not throwaway code you&apos;ll need to rebuild'
								},
								{
									icon: <LineChart />,
									t: 'Clear product roadmap',
									d: 'Data-driven priorities for v2 based on what users actually want and use'
								},
								{
									icon: <Rocket />,
									t: 'Investor-ready traction',
									d: 'Demonstrable user engagement and validation that strengthens funding conversations'
								},
								{
									icon: <MousePointer2 />,
									t: 'Fast pivot capability',
									d: 'Learn early enough to change direction without massive losses'
								},
								{
									icon: <ShieldCheck />,
									t: 'Cost-efficient validation',
									d: 'Prove viability for a fraction of the cost of full product development'
								}
							].map((item, index) => (
								<Card
									key={index}
									className="rounded-2xl border border-slate-100 bg-white p-6 transition-all duration-300 hover:-translate-y-2 hover:border-blue-300 hover:shadow-xl"
								>
									<div className="mb-3 text-blue-600">
										{item.icon}
									</div>
									<CardTitle className="mb-2 text-sm font-bold text-slate-900">
										{item.t}
									</CardTitle>
									<CardDescription className="text-xs leading-relaxed text-slate-500">
										{item.d}
									</CardDescription>
								</Card>
							))}
						</div>
					</div>
				</div>

				{/* --- How We Do It Section --- */}

				<div className="mb-16 text-center lg:text-left">
					<h3 className="mb-4 text-4xl font-black">
						How We Make It Happen
					</h3>
					<div className="h-1.5 w-24 rounded-full bg-white/30" />
				</div>

				<div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
					{[
						{
							i: <Target />,
							t: ' Discovery & Validation Workshop',
							d: 'We start by understanding your vision, target users, and business goals. Together, we identify your riskiest assumptions and prioritize features that test them effectively.'
						},
						{
							i: <Zap />,
							t: ' Core Feature Definition',
							d: 'We strip away indifferent ones and focus on the minimum feature set that proves your concept. Every feature must answer a critical question about your product&apos;s viability.'
						},
						{
							i: <MousePointer2 />,
							t: ' Rapid Prototyping & Design',
							d: 'Interactive prototypes show how the MVP will work and feel. We test user flows, gather early feedback, and refine before writing a single line of production code.'
						},
						{
							i: <Code2 />,
							t: 'Agile Development (4-8 Weeks)',
							d: 'We build in 2-week sprints with continuous progress updates. You see working software weekly, provide feedback, and stay involved without slowing us down.'
						},
						{
							i: <Users />,
							t: ' Launch & User Testing',
							d: "We deploy to real users - whether that's a beta group, pilot customers, or early adopters. Real usage data tells you what's working and what needs to change."
						},
						{
							i: <LineChart />,
							t: ' Learning & Iteration Plan',
							d: 'Post-launch, we analyze user behavior, gather feedback, and create a roadmap for v2. Now you have data-backed decisions instead of guesswork.'
						}
					].map((item, idx) => (
						<Card
							key={idx}
							className="group p-8 backdrop-blur-md transition-all duration-500 hover:-translate-y-2"
						>
							<div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 text-white group-hover:rotate-6">
								{item.i}
							</div>
							<CardTitle className="mb-4 text-xl font-bold transition-colors group-hover:text-blue-600">
								{item.t}
							</CardTitle>
							<CardDescription className="text-sm leading-relaxed">
								{item.d}
							</CardDescription>
						</Card>
					))}
				</div>
			</div>
		</div>
	);
}

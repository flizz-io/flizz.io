import {
	Layout,
	SmartphoneIcon,
	Cpu,
	ShieldCheck,
	Gauge,
	Globe,
	CheckCircle2,
	Play,
	AppWindow,
	Apple,
	PlayCircle
} from 'lucide-react';

import {
	Card,
	CardContent,
	CardDescription,
	CardTitle
} from '@/components/ui/card';

export default function MobileAppPage() {
	return (
		<div className="mt-10 flex min-h-screen items-center justify-center py-20 md:mt-20">
			<div className="flizz-container mx-auto">
				{/* --- Header Section --- */}
				<div className="mb-20 text-center">
					<div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-3 py-2 shadow-sm">
						<span className="flex h-2 w-2 animate-ping rounded-full bg-blue-600" />
						<span className="text-xs font-bold tracking-widest text-blue-700 uppercase">
							Native Mobile App Development
						</span>
					</div>
					<h2 className="mb-8 text-5xl leading-tight font-black tracking-tight text-slate-900 md:text-7xl">
						True Native <br />
						<span className="bg-linear-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
							Experiences
						</span>{' '}
						That Users Love.
					</h2>

					<p className="text-lg leading-relaxed text-slate-600 italic max-md:text-sm">
						"Native apps deliver the best performance, smoothest
						interactions, and full access to device capabilities.
						Whether you&apos;re building a new iOS or Android app
						from scratch or breathing new life into an aging one, we
						create mobile experiences that feel perfectly at home on
						each platform. Built with platform-native technologies,
						these apps respect design guidelines, leverage the
						latest features, and provide the polished experiences
						modern users expect."
					</p>
				</div>

				{/* --- You Need Us If (Mobile Issues Cards) --- */}
				<div className="mb-24">
					<h3 className="mb-10 text-center text-xl font-bold tracking-[0.2em] text-slate-400 uppercase lg:text-left">
						You Need Us If...
					</h3>
					<div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
						{[
							'You need deep hardware integration—camera, sensors, AR, health data, NFC',
							"Platform-specific features are essential to your app's core functionality",
							'Your app requires maximum performance and battery efficiency',
							'Your audience expects premium, native-feeling experiences',
							'You have an app idea that needs validation before full development',
							'Built on deprecated technology that&apos;s increasingly hard to maintain',
							'Crashes, bugs, and performance issues drive users away'
						].map((point, i) => (
							<Card
								key={i}
								className="group rounded-[2rem] border border-blue-50 bg-white p-8 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:bg-blue-600 hover:shadow-2xl"
							>
								<CardDescription className="text-sm font-bold text-slate-700 transition-colors group-hover:text-white">
									{point}
								</CardDescription>
							</Card>
						))}
					</div>
				</div>

				{/* --- How We Do It (The App Lifecycle) --- */}
				<div className="mb-24">
					<div className="mb-12 flex items-end justify-between">
						<h3 className="text-4xl font-black text-slate-900">
							How We Do It
						</h3>
						<div className="mx-8 mb-4 hidden h-px grow bg-slate-200 lg:block" />
					</div>

					<div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
						{[
							{
								i: <Globe />,
								t: '1. Discovery',
								d: 'Understand your vision, target users, core functionality.'
							},
							{
								i: <Play />,
								t: '2. Interactive Prototyping',
								d: 'Test your app idea with high-fidelity prototypes before writing code. Users can tap, swipe, navigate & experience the concept interactively.'
							},
							{
								i: <Layout />,
								t: '3. Platform Strategy',
								d: 'Define which platforms to target first - iOS, Android, or both simultaneously. Map features to platform capabilities.'
							},
							{
								i: <AppWindow />,
								t: '4. Native Design',
								d: 'iOS follows Apple&apos;s Human Interface Guidelines. Android follows Material Design. Each gets a natural feel.'
							},
							{
								i: <Apple />,
								t: '5. Swift for iOS',
								d: 'Build iOS apps using Swift. Full access to iOS frameworks, seamless integration with Apple ecosystem.'
							},
							{
								i: <SmartphoneIcon />,
								t: '6. Kotlin for Android',
								d: 'Develop Android apps with Kotlin. Access to all Android APIs, optimized for diverse device ecosystem.'
							},
							{
								i: <Cpu />,
								t: '7. Feature Integration',
								d: 'Leverage ARKit/ARCore, HealthKit, Pay widgets, Siri/Assistant, push notifications, and background processing.'
							},
							{
								i: <Gauge />,
								t: '8. Performance Optimization',
								d: 'Native code runs efficiently with minimal overhead. Optimize rendering, memory, and battery.'
							},
							{
								i: <ShieldCheck />,
								t: '9. Rigorous Testing',
								d: 'Test on real devices—various screen sizes, OS versions, and hardware. Ensure consistent performance.'
							},
							{
								i: <PlayCircle />,
								t: '10. Store Optimization',
								d: 'Prepare app store listings, screenshots, and handle submission process for App Store and Google Play.'
							}
						].map((step, idx) => (
							<Card
								key={idx}
								className="group rounded-2xl border border-transparent bg-blue-50/50 p-6 transition-all hover:border-blue-200 hover:bg-white"
							>
								<CardContent className="mb-4 p-0 text-blue-600 transition-transform group-hover:scale-110">
									{step.i}
								</CardContent>
								<CardTitle className="mb-2 text-sm font-bold text-slate-900">
									{step.t}
								</CardTitle>
								<CardTitle className="text-[11px] leading-relaxed text-slate-500">
									{step.d}
								</CardTitle>
							</Card>
						))}
					</div>
				</div>

				{/* --- What You Get (The Deliverables Menu) --- */}
				<Card className="relative overflow-hidden rounded-[3rem] bg-slate-900 p-12 text-white md:p-20">
					{/* Background Text Accent */}
					<CardTitle className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[15rem] font-black text-white/2 select-none">
						NATIVE
					</CardTitle>

					<div className="mb-16 text-center">
						<CardDescription className="mb-4 text-4xl font-black">
							What You Get
						</CardDescription>
						<p className="text-sm font-medium tracking-widest text-blue-400 uppercase">
							Superior Results through Native Precision
						</p>
					</div>

					<div className="grid gap-x-12 gap-y-10 md:grid-cols-2">
						{[
							{
								t: 'Validated concept',
								d: 'Test your app idea with real users before expensive development (if prototyping first).'
							},
							{
								t: 'Maximum performance and responsiveness',
								d: 'Native code runs faster with smoother animations and better battery life.'
							},
							{
								t: 'Full platform capability access',
								d: 'Use every device feature - advanced camera, AR, sensors, health data, and platform-specific APIs.'
							},
							{
								t: 'Platform-appropriate design',
								d: 'iOS apps that feel like iOS, Android apps that feel like Android - not generic compromises.'
							},
							{
								t: 'Latest features immediately',
								d: "Adopt new platform capabilities as soon as they're released. No waiting for cross-platform support."
							},
							{
								t: 'Optimal user experience',
								d: 'Gestures, transitions, interactions that match platform conventions - users feel immediately comfortable.'
							},
							{
								t: 'Better app store positioning',
								d: 'Native apps often perform better in store rankings and reviews.'
							},
							{
								t: 'Superior stability and reliability',
								d: 'Direct platform integration means fewer compatibility issues and edge cases.'
							},
							{
								t: 'Professional polish',
								d: 'Native development allows pixel-perfect implementation of designs and interactions.'
							},
							{
								t: 'Future-proof investment',
								d: 'As platforms evolve, native apps adapt more easily than cross-platform alternatives.'
							}
						].map((item, i) => (
							<div
								key={i}
								className="group flex items-start gap-4"
							>
								<div className="mt-1">
									<CheckCircle2
										className="text-blue-500"
										size={20}
									/>
								</div>
								<div>
									<h5 className="mb-1 text-lg font-bold transition-colors group-hover:text-blue-400">
										{item.t}
									</h5>
									<p className="text-sm leading-relaxed text-slate-400">
										{item.d}
									</p>
								</div>
							</div>
						))}
					</div>
				</Card>
			</div>
		</div>
	);
}

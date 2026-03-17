import {
	Smartphone,
	Globe,
	CloudOff,
	Zap,
	Bell,
	Monitor,
	Search,
	Share,
	Layers,
	CheckCircle,
	ShieldCheck
} from 'lucide-react';

import { Card, CardDescription, CardTitle } from '@/components/ui/card';

export default function PWADevelopmentPage() {
	return (
		<div className="mt-10 flex min-h-screen items-center justify-center py-20 md:mt-20">
			<div className="flizz-container mx-auto">
				{/* --- Hero / Header --- */}
				<div className="mb-20 text-center">
					<div className="mb-6 inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-1.5 text-xs font-bold tracking-wider text-blue-600 uppercase">
						<Smartphone size={14} /> Progressive Web Apps
					</div>
					<h2 className="mb-6 text-5xl font-black tracking-tight text-slate-900 md:text-7xl">
						App-like experiences <br />
						<span className="text-blue-600 italic">
							without native complexity.
						</span>
					</h2>
					<p className="mx-auto max-w-3xl text-lg leading-relaxed text-slate-600">
						Progressive Web Apps deliver the best of both worlds:
						the reach of websites with the capabilities of native
						apps. Users access them instantly through browsers - no
						downloads, no app store approval, no platform
						restrictions. Yet they work offline, send push
						notifications, and install to home screens just like
						native apps. One codebase reaches every platform,
						updates automatically, and eliminates the friction that
						kills user adoption.
					</p>
				</div>

				{/* --- You Need Us If (The "Problem" Section) --- */}
				<Card className="relative mb-24 rounded-[3rem] bg-slate-900 p-12 text-white">
					{/* Background Decorative Gradient */}
					<div className="absolute top-0 right-0 h-64 w-64 rounded-full bg-cyan-500/10 blur-[100px]" />

					<CardTitle className="mb-12 border-l-4 border-blue-500 pl-6 text-3xl font-bold">
						You Need Us If...
					</CardTitle>
					<div className="grid gap-x-12 gap-y-6 md:grid-cols-2">
						{[
							'Building separate iOS and Android apps exceeds budget or timeline',
							'User friction from downloads and installations hurts conversion rates',
							'You need instant access - users should click a link and start using immediately',
							'Offline functionality is critical but native development is too expensive',
							'Cross-platform reach matters more than platform-specific features',
							'You want automatic updates without users downloading anything',
							'SEO and discoverability matter - app stores hide you, search engines find PWAs'
						].map((point, i) => (
							<div
								key={i}
								className="group flex items-start gap-4"
							>
								<div className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-cyan-500/20 text-blue-400 transition-colors group-hover:bg-blue-500 group-hover:text-white">
									<CheckCircle size={14} />
								</div>
								<span className="leading-relaxed text-slate-300 transition-colors group-hover:text-white">
									{point}
								</span>
							</div>
						))}
					</div>
				</Card>

				{/* --- How We Do It (The Process Steps) --- */}
				<div className="mb-24">
					<h3 className="mb-16 text-center text-4xl font-bold text-slate-900">
						How We Do It
					</h3>
					<div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">
						{[
							{
								icon: <Globe />,
								title: '1. Strategy & Feature Planning',
								desc: 'We assess which native capabilities you need - offline access, push notifications, camera, location? We design PWA architecture that delivers app-like experiences within browser capabilities.'
							},
							{
								icon: <Monitor />,
								title: '2. Responsive Design for All Devices',
								desc: 'One interface adapts beautifully to phones, tablets, and desktops. Touch-optimized for mobile, efficient for desktop - seamless across every screen size.'
							},
							{
								icon: <CloudOff />,
								title: '3. Offline-First Architecture',
								desc: 'Service workers cache essential content and functionality. Your PWA works without internet, syncs when reconnected. Users never hit dead ends.'
							},
							{
								icon: <Zap />,
								title: '4. Fast Performance Optimization',
								desc: 'Aggressive caching, lazy loading, and optimized assets. PWAs load instantly, even on slow connections. Better performance than most native apps.'
							},
							{
								icon: <Bell />,
								title: '5. Installation & Engagement Features',
								desc: 'Install prompts add PWAs to home screens with custom icons. Push notifications re-engage users. Looks and behaves like a native app.'
							},
							{
								icon: <Smartphone />,
								title: '6. Cross-Platform Testing',
								desc: 'Verify functionality across browsers (Chrome, Safari, Firefox, Edge) and devices (iOS, Android, desktop). Consistent experience everywhere.'
							},
							{
								icon: <Layers />,
								title: '7. App-Like Interactions',
								desc: "Smooth animations, gesture support, and native-feeling interactions. Users forget they're in a browser - it just feels like an app."
							}
						].map((step, idx) => (
							<Card
								key={idx}
								className="relative border p-6 transition-all hover:-translate-y-2"
							>
								<div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-blue-600">
									{step.icon}
								</div>
								<CardTitle className="mb-3 text-xl leading-snug font-bold text-slate-900">
									{step.title}
								</CardTitle>
								<CardDescription className="text-sm leading-relaxed text-slate-500">
									{step.desc}
								</CardDescription>
							</Card>
						))}
					</div>
				</div>

				{/* --- What You Get (The Deliverables) --- */}

				<div className="mb-16 flex flex-col items-center justify-between gap-6 md:flex-row">
					<h3 className="mx-auto text-4xl leading-tight font-black md:text-5xl">
						What You Get
					</h3>
				</div>

				<div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
					{[
						{
							t: 'Instant access via URLs',
							d: 'Share a link, users start using immediately. No app store searches or download friction.',
							icon: <Share />
						},
						{
							t: 'Cross-platform reach',
							d: 'Works on iOS, Android, desktop, tablets. Build once, run everywhere with one codebase.',
							icon: <Globe />
						},
						{
							t: 'Offline functionality',
							d: 'Core features work without internet, sync automatically when connection returns.',
							icon: <CloudOff />
						},
						{
							t: 'Push notifications',
							d: 'Re-engage users with timely updates, just like native apps.',
							icon: <Bell />
						},
						{
							t: 'Home screen installation',
							d: 'Users add your PWA to home screens - looks and launches like a native app.',
							icon: <Smartphone />
						},
						{
							t: 'Automatic updates',
							d: 'Deploy updates instantly to all users. No waiting for app store approval or downloads.',
							icon: <Zap />
						},
						{
							t: 'SEO and discoverability',
							d: 'Search engines index PWAs. Organic traffic drives adoption without app store marketing.',
							icon: <Search />
						},
						{
							t: 'Lower development costs',
							d: 'One team, one codebase vs. separate native iOS and Android development.',
							icon: <Zap />
						},
						{
							t: 'No platform fees',
							d: 'Bypass app store commissions and approval processes. You control distribution.',
							icon: <ShieldCheck />
						},
						{
							t: 'Better performance',
							d: 'Faster load times than many native apps, especially on slower connections.',
							icon: <Zap />
						}
					].map((item, i) => (
						<Card
							key={i}
							className="rounded-3xl border p-8 transition-all hover:border-blue-600"
						>
							<div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-blue-600">
								{item.icon}
							</div>
							<CardTitle className="mb-2 text-lg font-bold">
								{item.t}
							</CardTitle>
							<CardDescription className="text-sm leading-relaxed opacity-90">
								{item.d}
							</CardDescription>
						</Card>
					))}
				</div>
			</div>
		</div>
	);
}

import {
	Blocks,
	Puzzle,
	ShieldCheck,
	Zap,
	Layout,
	Database,
	Code2,
	Settings,
	LifeBuoy,
	ArrowRight,
	Settings2,
	RefreshCw
} from 'lucide-react';

import {
	Card,
	CardContent,
	CardDescription,
	CardTitle
} from '@/components/ui/card';
export default function WPPluginsPage() {
	return (
		<div className="mt-10 flex min-h-screen items-center justify-center py-20 md:mt-20">
			<div className="flizz-container mx-auto">
				{/* --- Header Section --- */}
				<div className="mb-20 text-center">
					<div className="mb-4 flex items-center justify-center gap-3 font-bold tracking-tighter text-blue-600">
						<div className="h-1 w-12 rounded-full bg-blue-600" />
						<span className="text-sm uppercase">
							WordPress Plugin Development
						</span>
					</div>

					<h2 className="text-5xl leading-tight font-black tracking-tight text-slate-900 md:text-7xl">
						Extend WordPress to Do <br />
						<span className="text-blue-600 italic">
							Exactly
						</span>{' '}
						What You Need.
					</h2>

					<p className="text-lg leading-relaxed text-slate-600 max-sm:text-sm">
						WordPress powers your site, but standard plugins only
						get you so far. Custom WordPress plugins add specialized
						functionality tailored to your exact requirements -
						without the bloat, conflicts, or limitations of generic
						solutions. We build secure, performant plugins that
						extend WordPress capabilities while maintaining
						compatibility, following best practices, and integrating
						seamlessly with your existing setup.
					</p>
				</div>

				{/* --- You Need Us If (Problem/Solution Cards) --- */}
				<div className="mb-24">
					<h3 className="mb-10 flex items-center gap-3 text-2xl font-bold text-slate-800">
						<Puzzle className="text-blue-600" /> You Need Us If
					</h3>
					<div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
						{[
							'Existing plugins almost work but miss critical features you need',
							'Multiple plugins conflict or slow your site down',
							'You need specialized functionality no plugin offers',
							'Generic plugins include features you don&apos;t use but pay for',
							'Security concerns with poorly-coded third-party plugins',
							'You want WooCommerce extended with custom e-commerce features',
							'Integration with external systems requires custom development',
							'Your workflow or business model doesn&apos;t fit standard plugin capabilities'
						].map((point, i) => (
							<Card
								key={i}
								className="group rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-3 hover:border-blue-500 hover:shadow-xl"
							>
								<div className="mb-4 flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
									<ArrowRight size={16} />
								</div>
								<CardTitle className="text-sm leading-snug font-medium text-slate-700">
									{point}
								</CardTitle>
							</Card>
						))}
					</div>
				</div>

				{/* --- How We Do It (The Process Steps) --- */}
				<Card className="relative mb-24 overflow-hidden rounded-[3rem] bg-slate-900 p-10 text-white md:p-16">
					<div className="absolute top-0 right-0 p-12 opacity-5">
						<Blocks size={300} />
					</div>

					<CardTitle className="mb-16 text-3xl font-bold">
						How We Do It
					</CardTitle>
					<div className="grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-4">
						{[
							{
								i: <Layout />,
								t: '1. Requirements Analysis & WordPress Assessment',
								d: 'Understand what functionality you need and why. Review current setup, themes, and identify conflicts.'
							},
							{
								i: <Database />,
								t: '2. Custom Plugin Architecture',
								d: 'Design structure following WordPress standards - hooks, filters, custom post types, and taxonomies.'
							},
							{
								i: <ShieldCheck />,
								t: '3. Secure Development',
								d: 'Code following WordPress Coding Standards. Proper sanitization, validation, and security measures.'
							},
							{
								i: <Settings2 />,
								t: '4. Admin Interface Development',
								d: 'Create intuitive settings pages and interfaces within WordPress admin using familiar patterns.'
							},
							{
								i: <Code2 />,
								t: '5. Frontend Functionality',
								d: 'Develop user-facing features with shortcodes, blocks, or widgets. Responsive design to match your theme.'
							},
							{
								i: <Settings />,
								t: '6. Integration & Compatibility',
								d: 'Ensure compatibility with popular plugins like WooCommerce, ACF, Yoast, and WordPress updates.'
							},
							{
								i: <Zap />,
								t: '7. Performance Optimization',
								d: 'Efficient database queries, proper caching, and lazy loading. Plugins shouldn&apos;t slow your site down.'
							},
							{
								i: <LifeBuoy />,
								t: '8. Documentation & Support',
								d: 'Complete documentation for using the plugin. Training for your team and ongoing maintenance.'
							}
						].map((step, idx) => (
							<CardContent
								key={idx}
								className="group relative p-0"
							>
								<div className="mb-5 text-blue-400 transition-transform group-hover:scale-110">
									{step.i}
								</div>
								<h4 className="mb-3 leading-tight font-bold text-slate-100 transition-colors group-hover:text-blue-300">
									{step.t}
								</h4>
								<p className="text-xs leading-relaxed text-slate-400">
									{step.d}
								</p>
							</CardContent>
						))}
					</div>
				</Card>

				{/* --- What You Get (The Output Grid) --- */}
				<div className="relative">
					<div className="mb-16">
						<h3 className="mb-2 text-4xl font-black text-slate-900">
							What You Get
						</h3>
						<p className="text-xs font-bold tracking-[0.3em] text-blue-600 uppercase">
							Tailored Performance & Reliability
						</p>
					</div>

					<div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
						{[
							{
								t: 'Custom functionality built for your needs',
								d: 'Exactly what you require - no bloat, no unused features, no compromises',
								icon: <Puzzle />
							},
							{
								t: 'WordPress-native integration',
								d: 'Feels like part of WordPress, not bolted on - familiar interfaces and workflows',
								icon: <Layout />
							},
							{
								t: 'Secure, standards-compliant code',
								d: 'Built following WordPress best practices - safe from common vulnerabilities',
								icon: <ShieldCheck />
							},
							{
								t: 'Performance-optimized',
								d: 'Efficient code that doesn&apos;t slow your site - proper caching and database optimization',
								icon: <Zap />
							},
							{
								t: 'Conflict-free operation',
								d: 'Compatible with popular plugins and themes - tested to prevent issues',
								icon: <Settings />
							},
							{
								t: 'Easy to use admin interface',
								d: 'Intuitive settings and management within familiar WordPress dashboard',
								icon: <Settings2 />
							},
							{
								t: 'Complete ownership',
								d: 'Your plugin, your code - modify or extend anytime without dependencies',
								icon: <Code2 />
							},
							{
								t: 'Long-term compatibility',
								d: 'Maintained to work with WordPress updates and evolving requirements',
								icon: <RefreshCw size={20} />
							}
						].map((item, i) => (
							<Card
								key={i}
								className="flex gap-5 rounded-[2rem] border border-slate-100 bg-white p-8 shadow-sm transition-all hover:border-blue-200 hover:shadow-2xl"
							>
								<div className="mt-1 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 transition-all group-hover:bg-blue-600 group-hover:text-white">
									{item.icon}
								</div>
								<CardContent className="p-0">
									<CardTitle className="mb-2 leading-snug font-bold text-slate-900">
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

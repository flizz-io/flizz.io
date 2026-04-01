import {
	ArrowRight,
	Brain,
	CalendarHeart,
	ChartNoAxesCombined,
	Globe,
	Laptop,
	Package,
	PenTool,
	Sparkles
} from 'lucide-react';
import Link from 'next/link';
import React from 'react';

import {
	Card,
	CardContent,
	CardDescription,
	CardTitle
} from '@/components/ui/card';

interface Service {
	title: string;
	description: string;
	icon: React.ReactNode;
	article: string;
}

const services: Service[] = [
	{
		title: 'Engineering',
		description:
			'Explore in-depth developer tutorials and new technology announcements created by professional engineers in the Toptal network.',
		icon: <Laptop />,
		article: 'Read engineering articles'
	},
	{
		title: 'Design',
		description:
			'Explore advanced design topics ranging from detailed design tutorials to comprehensive coverage of new design techniques and technologies.',
		icon: <PenTool />,
		article: 'Read design articles'
	},
	{
		title: 'Management Consulting',
		description:
			'Your hub for cutting-edge finance studies and analysis, including innovative strategies on raising capital and new finance trends and tech.',
		icon: <ChartNoAxesCombined />,
		article: 'Read management consulting articles'
	},
	{
		title: 'Projects',
		description:
			'A focal point for current best practices, tricks of the trade, and state of knowledge in Project Management and Agile leadership.',
		icon: <CalendarHeart />,
		article: 'Read project articles'
	},
	{
		title: 'Product',
		description:
			'Your source for cutting-edge research and writing on the practice of Product Management, ranging from rapid prototyping to advanced pricing models and more.',
		icon: <Package />,
		article: 'Read product articles'
	},
	{
		title: 'Marketing',
		description:
			'The Toptal Marketing Blog is a hub for discovering the latest marketing tools, best practices, and advanced digital strategies.',
		icon: <Sparkles />,
		article: 'Read marketing articles'
	},
	{
		title: 'Flizz Insights',
		description:
			'Explore research and expert analysis on the Future of Work, with articles on workplace efficiency and innovation.',
		icon: <Brain />,
		article: 'Read flizz articles'
	},
	{
		title: 'Executive Guidance',
		description:
			"Offering insights from Toptal's key industry and consulting executives, the Executive Guidance Blog is a hub for in-depth analysis.",
		icon: <Globe />,
		article: 'Read executive guidance articles'
	}
];

export default function ServiceBlog() {
	return (
		<div className="flizz-container mx-auto mb-20 py-10">
			<div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
				{services.map((service, i) => (
					<Card
						key={i}
						className="group h-[230px] p-5 transition-all duration-300 hover:-translate-y-2"
					>
						<span className="text-blue-600">{service.icon}</span>
						<CardTitle>{service.title}</CardTitle>
						<CardDescription>{service.description}</CardDescription>
						<CardContent className="p-0 group-hover:block sm:hidden">
							<Link
								href={'#'}
								className="flex items-center justify-between transition-all duration-300"
							>
								<span className="text-blue-600">
									{service.article}
								</span>

								<span className="text-blue-600">
									<ArrowRight size={18} />
								</span>
							</Link>
						</CardContent>
					</Card>
				))}
			</div>
		</div>
	);
}

import Image from 'next/image';

import {
	Card,
	CardContent,
	CardFooter,
	CardHeader,
	CardTitle
} from '@/components/ui/card';

interface Author {
	name: string;
	badge: string;
	bio: string;
	image: string;
}

interface Article {
	category: string;
	title: string;
	description: string;
	readTime: string;
	author: Author;
}

export default function WhichBetter() {
	const articles: Article[] = [
		{
			category: 'ENGINEERING > WEB FRONT-END',
			title: 'Angular vs. React: Which Is Better for Modern Front-end Development?',
			description:
				"React still leads adoption, but Angular is more viable than ever. This in-depth comparison explains what's changed, where each excels, and how to choose the right front-end framework or library based on team constraints, not hype.",
			readTime: '23-MINUTE READ',
			author: {
				name: 'Meer Rifat',
				badge: 'Verified Expert in Engineering',
				bio: 'Rifat is a web developer with extensive experience designing and scaling front-end architectures across React and Angular. He has led framework evaluations, application rewrites, and...',
				image: '/blog1.avif'
			}
		},
		{
			category: 'ENGINEERING > ENGINEERING MANAGEMENT',
			title: 'A Day in the Life of an Engineering Manager',
			description:
				'Engineering managers tend to have a wide range of responsibilities. In this article, Karl Hughes, founder of Draft.dev, shares what a typical day in the life of an engineering manager looks like.',
			readTime: '7-MINUTE READ',
			author: {
				name: 'Zahid showrav',
				badge: 'Verified Expert in Engineering',
				bio: "Zahid is a former software engineering manager and CTO turned writer. He's currently the founder of Draft.dev.",

				image: '/blog2.avif'
			}
		},
		{
			category: 'ENGINEERING > BACK-END',
			title: 'gRPC vs. REST: Key Differences, Performance, and Use Cases',
			description:
				'Trying to decide between gRPC and REST? This guide goes beyond surface comparisons to focus on the performance and operational trade-offs that determine which API framework is right for your next build.',
			readTime: '23-MINUTE READ',
			author: {
				name: 'Riyad',
				badge: 'Verified Expert in Engineering',
				bio: 'Riyad is a solutions architect and senior software engineer with deep expertise in microservices, gRPC, REST, and large-scale distributed systems. He has led high-traffic modernization projects acros...',
				image: '/blog3.avif'
			}
		}
	];

	return (
		<div className="flizz-container mx-auto py-20">
			<div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
				{articles.map((article, index) => (
					<Card
						key={index}
						className="group"
					>
						<Image
							width={500}
							height={500}
							src={article.author.image}
							alt="blog "
							className="w-full"
						/>

						<CardHeader className="pb-2">
							<small className="text-xs font-semibold tracking-wider text-blue-600 uppercase">
								{article.category}
							</small>
							<CardTitle className="mt-2 text-xl leading-tight font-bold">
								{article.title}
							</CardTitle>
						</CardHeader>

						<CardContent className="grow">
							<p className="mb-4 text-sm leading-relaxed text-gray-600">
								{article.description}
							</p>
							<div className="flex items-center justify-between">
								<span className="text-xs font-bold text-gray-400">
									{article.readTime}
								</span>
								<span className="hidden text-blue-600 transition-all duration-300 group-hover:block">
									continue reading{' '}
								</span>
							</div>
						</CardContent>

						<CardFooter className="flex items-center gap-3 p-6">
							<div className="author-info">
								<strong className="block text-sm font-bold text-gray-800">
									By {article.author.name}
								</strong>
								<p className="mt-0.5 line-clamp-2 text-xs text-gray-500">
									{article.author.bio}
								</p>
							</div>
						</CardFooter>
					</Card>
				))}
			</div>
		</div>
	);
}

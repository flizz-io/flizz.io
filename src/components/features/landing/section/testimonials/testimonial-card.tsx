import { Star } from 'lucide-react';

import Image from 'next/image';

import { Card, CardContent } from '@/components/ui/card';
interface TestimonialCardProps {
	name: string;
	role: string;
	avatar: string;
	text: string;
	rating?: number;
}

export function TestimonialCard({
	name,
	role,
	avatar,
	text,
	rating = 5
}: TestimonialCardProps) {
	return (
		<Card className="flex w-[350px] shrink-0 flex-col gap-4 rounded-xl border border-black/5 bg-black/2 p-6 sm:w-[400px] dark:border-white/5 dark:bg-white/2">
			<div className="flex items-center gap-1 text-[#f97316]">
				{Array.from({ length: 5 }).map((_, i) => (
					<Star
						key={i}
						className={`h-4 w-4 ${i < rating ? 'fill-current' : 'fill-transparent'}`}
					/>
				))}
			</div>
			<CardContent className="text-foreground/80 min-h-[100px] flex-1 text-sm leading-relaxed">
				{text}
			</CardContent>
			<div className="mt-2 flex items-center gap-3">
				<div className="relative h-10 w-10 overflow-hidden rounded-full">
					<Image
						src={avatar}
						alt={name}
						width={600}
						height={600}
						className="object-cover"
						sizes="40px"
					/>
				</div>
				<div className="flex flex-col">
					<span className="text-sm font-semibold">{name}</span>
					<span className="text-muted-foreground text-xs">
						{role}
					</span>
				</div>
			</div>
		</Card>
	);
}

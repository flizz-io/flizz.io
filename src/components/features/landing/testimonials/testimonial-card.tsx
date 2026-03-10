import { Star } from 'lucide-react';
import Image from 'next/image';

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
		<div className="flex w-[350px] shrink-0 flex-col gap-4 rounded-xl border border-black/5 bg-black/[0.02] p-6 shadow-sm dark:border-white/5 dark:bg-white/[0.02] sm:w-[400px]">
			<div className="flex items-center gap-1 text-[#f97316]">
				{Array.from({ length: 5 }).map((_, i) => (
					<Star
						key={i}
						className={`h-4 w-4 ${i < rating ? 'fill-current' : 'fill-transparent'}`}
					/>
				))}
			</div>
			<p className="flex-1 text-sm text-foreground/80 leading-relaxed min-h-[100px]">
				{text}
			</p>
			<div className="flex items-center gap-3 mt-2">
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
					<span className="text-xs text-muted-foreground">
						{role}
					</span>
				</div>
			</div>
		</div>
	);
}

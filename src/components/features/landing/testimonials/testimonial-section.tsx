'use client';

import { motion } from 'motion/react';
import { useState } from 'react';

import { TestimonialCard } from './testimonial-card';

const testimonialsRow1 = [
	{
		name: 'Marcus Lee',
		role: 'Product Manager, NovaTech',
		avatar: 'https://i.pravatar.cc/150?u=1',
		text: 'Before, we wasted time going back and forth with designers. Now we get clean, clear visuals on the first try. Which lets us focus on what really matters.',
		rating: 5
	},
	{
		name: 'Bruno Rivera',
		role: 'Brand Strategist, Studio Hive',
		avatar: 'https://i.pravatar.cc/150?u=2',
		text: "It's not just about looking good. It's about showing up confidently every time. That's what they help us do, and it's changed how our team feels about our brand.",
		rating: 5
	},
	{
		name: 'Malik Johnson',
		role: 'Founder, GrowthLoop',
		avatar: 'https://i.pravatar.cc/150?u=3',
		text: 'We were struggling to present ourselves professionally until we worked with them. Now our brand looks like it belongs with the leaders in our space.',
		rating: 5
	},
	{
		name: 'Marcus Lee',
		role: 'Product Manager, NovaTech',
		avatar: 'https://i.pravatar.cc/150?u=4',
		text: 'Before, we wasted time going back and forth with designers. Now we get clean, clear visuals on the first try. Which lets us focus on what really matters.',
		rating: 5
	},
	{
		name: 'Bruno Rivera',
		role: 'Brand Strategist, Studio Hive',
		avatar: 'https://i.pravatar.cc/150?u=5',
		text: "It's not just about looking good. It's about showing up confidently every time. That's what they help us do, and it's changed how our team feels about our brand.",
		rating: 5
	}
];

const testimonialsRow2 = [
	{
		name: 'Rui Hachi',
		role: 'Solo SaaS Builder',
		avatar: 'https://i.pravatar.cc/150?u=6',
		text: 'As a non-designer, I finally felt in control. The layout just made sense and looked incredible out of the box.',
		rating: 5
	},
	{
		name: 'Michael Kith',
		role: 'Indie App Dev',
		avatar: 'https://i.pravatar.cc/150?u=7',
		text: 'Linea helped us look polished without hiring a whole design team. Our brand has never felt this aligned online.',
		rating: 5
	},
	{
		name: 'Ayla Noor',
		role: 'Founder, Sunday Studio',
		avatar: 'https://i.pravatar.cc/150?u=8',
		text: 'Linea made launching our site feel effortless. The design was clean, fast, and surprisingly flexible. We went live in days, not weeks.',
		rating: 5
	},
	{
		name: 'Rui Hachi',
		role: 'Solo SaaS Builder',
		avatar: 'https://i.pravatar.cc/150?u=9',
		text: 'As a non-designer, I finally felt in control. The layout just made sense and looked incredible out of the box.',
		rating: 5
	},
	{
		name: 'Michael Kith',
		role: 'Indie App Dev',
		avatar: 'https://i.pravatar.cc/150?u=10',
		text: 'Linea helped us look polished without hiring a whole design team. Our brand has never felt this aligned online.',
		rating: 5
	}
];

export function TestimonialSection() {
	const [slow, setSlow] = useState(false);

	return (
		<section className="py-24 bg-background overflow-hidden flizz-container">
			{/* Heading */}
			<div className="mb-12">
				<h2 className="text-3xl md:text-5xl font-medium text-center text-foreground">
					We love what we do, and{' '}
					<span className="font-serif italic text-muted-foreground">
						they love the results.
					</span>
				</h2>
			</div>

			{/* Fade edge */}
			<div
				className="flex flex-col gap-6"
				style={{
					WebkitMaskImage:
						'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
					maskImage:
						'linear-gradient(to right, transparent, black 10%, black 90%, transparent)'
				}}
			>
				{/* Row 1 (Right → Left) */}
				<div
					className="overflow-hidden"
					onMouseEnter={() => setSlow(true)}
					onMouseLeave={() => setSlow(false)}
				>
					<motion.div
						className="flex gap-6 w-max"
						animate={{ x: ['0%', '-50%'] }}
						transition={{
							ease: 'linear',
							duration: slow ? 100 : 40,
							repeat: Infinity
						}}
					>
						{[...testimonialsRow1, ...testimonialsRow1].map(
							(testimonial, i) => (
								<TestimonialCard
									key={`row1-${i}`}
									{...testimonial}
								/>
							)
						)}
					</motion.div>
				</div>

				{/* Row 2 (Left → Right) */}
				<div
					className="overflow-hidden"
					onMouseEnter={() => setSlow(true)}
					onMouseLeave={() => setSlow(false)}
				>
					<motion.div
						className="flex gap-6 w-max"
						animate={{ x: ['-50%', '0%'] }}
						transition={{
							ease: 'linear',
							duration: slow ? 90 : 45,
							repeat: Infinity
						}}
					>
						{[...testimonialsRow2, ...testimonialsRow2].map(
							(testimonial, i) => (
								<TestimonialCard
									key={`row2-${i}`}
									{...testimonial}
								/>
							)
						)}
					</motion.div>
				</div>
			</div>
		</section>
	);
}

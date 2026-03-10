'use client';

import {
	motion,
	useAnimationFrame,
	useMotionValue,
	useSpring,
	useTransform
} from 'motion/react';
import { useState, useEffect } from 'react';

import { TestimonialCard } from './testimonial-card';

const testimonialsRow1: TestimonialRowType[] = [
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

const testimonialsRow2: TestimonialRowType[] = [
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

type TestimonialRowType = {
	name: string;
	role: string;
	avatar: string;
	text: string;
	rating: number;
};

function TestimonialRow({
	items,
	speed
}: {
	items: TestimonialRowType[];
	speed: number;
}) {
	const [hovered, setHovered] = useState(false);
	const velocity = useSpring(speed, {
		stiffness: 200,
		damping: 50
	});

	useEffect(() => {
		velocity.set(hovered ? 0 : speed);
	}, [hovered, speed, velocity]);

	const baseX = useMotionValue(0);

	useAnimationFrame((t, delta) => {
		const moveBy = velocity.get() * (Math.min(delta, 50) / 1000);
		baseX.set(baseX.get() + moveBy);
	});

	const x = useTransform(baseX, (v) => {
		if (speed < 0) {
			return `${v % 50}%`;
		} else {
			return `${(v % 50) - 50}%`;
		}
	});

	return (
		<div
			className="overflow-hidden"
			onMouseEnter={() => setHovered(true)}
			onMouseLeave={() => setHovered(false)}
		>
			<motion.div
				className="flex w-max gap-6"
				style={{ x }}
			>
				{[...items, ...items].map((testimonial, i) => (
					<TestimonialCard
						key={i}
						{...testimonial}
					/>
				))}
			</motion.div>
		</div>
	);
}

export function TestimonialSection() {
	return (
		<section className="bg-background flizz-container overflow-hidden py-24">
			{/* Heading */}
			<div className="mb-12">
				<h2 className="text-foreground text-center text-3xl font-medium md:text-5xl">
					We love what we do, and{' '}
					<span className="text-muted-foreground font-serif italic">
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
				<TestimonialRow
					items={testimonialsRow1}
					speed={-1.25}
				/>

				{/* Row 2 (Left → Right) */}
				<TestimonialRow
					items={testimonialsRow2}
					speed={1.11}
				/>
			</div>
		</section>
	);
}

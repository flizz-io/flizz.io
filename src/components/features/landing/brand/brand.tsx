'use client';

import Image from 'next/image';
import Marquee from 'react-fast-marquee';

export default function Brand() {
	const logos = [
		'/brand1.png',
		'/brand1.png',
		'/brand1.png',
		'/brand1.png',
		'/brand1.png',
		'/brand1.png',
		'/brand1.png',
		'/brand1.png',
		'/brand1.png',
		'/brand1.png',
		'/brand1.png'
	];
	return (
		<div className="flizz-container mx-auto py-5">
			<h2 className="mb-15 text-center text-2xl font-bold text-slate-900 md:text-3xl dark:text-white">
				Trusted by businesses building what&apos;s next
			</h2>

			<Marquee
				pauseOnHover
				speed={50}
				gradient
			>
				{logos.map((l, index) => (
					<Image
						key={index}
						className="mx-10 size-18"
						width={300}
						height={300}
						src={l}
						alt="logo"
					/>
				))}
			</Marquee>
		</div>
	);
}

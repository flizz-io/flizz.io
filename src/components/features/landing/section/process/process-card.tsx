import { ReactNode } from 'react';

import { Card, CardContent, CardTitle } from '@/components/ui/card';

export interface ProcessCardProps {
	number: string;
	title: string;
	description: string;
	whatYouGet: string;
	illustration: ReactNode;
}

export function ProcessCard({
	number,
	title,
	description,
	whatYouGet,
	illustration
}: ProcessCardProps) {
	return (
		<Card className="flex w-full flex-col items-center p-4 md:p-6">
			<div className="mb-4 flex w-full items-center justify-between">
				<span className="text-primary text-xl font-medium">
					{number}
				</span>
				<div className="flex w-5 cursor-pointer flex-col gap-1">
					<div className="h-0.5 w-full rounded-full bg-(--primary-light)"></div>
					<div className="h-0.5 w-full rounded-full bg-(--primary-light)"></div>
					<div className="h-0.5 w-full rounded-full bg-(--primary-light)"></div>
				</div>
			</div>

			<div className="relative mb-6 flex h-48 w-full items-center justify-center overflow-hidden rounded-2xl border border-gray-50 bg-[#f8fbff]">
				{illustration}
			</div>

			<div className="w-full">
				<CardTitle className="mb-2 text-xl font-medium text-gray-900">
					{title}
				</CardTitle>

				<CardContent className="mb-4 p-0 text-[15px] leading-relaxed text-gray-500">
					{description}
				</CardContent>
				<div className="mt-auto border-t border-gray-100 pt-4">
					<p className="mb-1 text-xs font-semibold tracking-wider text-gray-400 uppercase">
						What You Get
					</p>
					<p className="text-[14px] font-medium text-gray-700">
						{whatYouGet}
					</p>
				</div>
			</div>
		</Card>
	);
}

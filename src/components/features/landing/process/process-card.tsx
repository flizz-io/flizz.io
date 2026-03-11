import { ReactNode } from 'react';

export interface ProcessCardProps {
	number: string;
	title: string;
	description: string;
	whatYouGet: string;
	illustration: ReactNode;
}

export default function ProcessCard({
	number,
	title,
	description,
	whatYouGet,
	illustration
}: ProcessCardProps) {
	return (
		<div className="flex w-full flex-col items-center rounded-2xl border border-gray-100 bg-white p-6 shadow-[0_2px_20px_-10px_rgba(0,0,0,0.05)]">
			<div className="mb-4 flex w-full items-center justify-between">
				<span className="text-xl font-medium text-[#3b82f6]">
					{number}
				</span>
				<div className="flex w-5 cursor-pointer flex-col gap-1">
					<div className="h-0.5 w-full rounded-full bg-blue-200"></div>
					<div className="h-0.5 w-full rounded-full bg-blue-200"></div>
					<div className="h-0.5 w-full rounded-full bg-blue-200"></div>
				</div>
			</div>

			<div className="relative mb-6 flex h-48 w-full items-center justify-center overflow-hidden rounded-2xl border border-gray-50 bg-[#f8fbff]">
				{illustration}
			</div>

			<div className="w-full">
				<h3 className="mb-2 text-xl font-medium text-gray-900">
					{title}
				</h3>
				<p className="mb-4 text-[15px] leading-relaxed text-gray-500">
					{description}
				</p>
				<div className="mt-auto border-t border-gray-100 pt-4">
					<p className="mb-1 text-xs font-semibold tracking-wider text-gray-400 uppercase">
						What You Get
					</p>
					<p className="text-[14px] font-medium text-gray-700">
						{whatYouGet}
					</p>
				</div>
			</div>
		</div>
	);
}

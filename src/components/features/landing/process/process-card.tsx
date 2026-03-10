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
		<div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-[0_2px_20px_-10px_rgba(0,0,0,0.05)] w-full flex flex-col items-center">
			<div className="w-full flex justify-between items-center mb-4">
				<span className="text-[#3b82f6] text-xl font-medium">
					{number}
				</span>
				<div className="flex flex-col gap-1 w-5 cursor-pointer">
					<div className="w-full h-0.5 bg-blue-200 rounded-full"></div>
					<div className="w-full h-0.5 bg-blue-200 rounded-full"></div>
					<div className="w-full h-0.5 bg-blue-200 rounded-full"></div>
				</div>
			</div>

			<div className="w-full bg-[#f8fbff] rounded-2xl h-48 mb-6 overflow-hidden relative flex items-center justify-center border border-gray-50">
				{illustration}
			</div>

			<div className="w-full">
				<h3 className="text-xl font-medium text-gray-900 mb-2">
					{title}
				</h3>
				<p className="text-gray-500 text-[15px] leading-relaxed mb-4">
					{description}
				</p>
				<div className="pt-4 border-t border-gray-100 mt-auto">
					<p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1">
						What You Get
					</p>
					<p className="text-[14px] text-gray-700 font-medium">
						{whatYouGet}
					</p>
				</div>
			</div>
		</div>
	);
}

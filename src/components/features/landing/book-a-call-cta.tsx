import type React from 'react';

import { Button } from '@/components/ui/button';
import { cn } from '@/utils';

export function BookACallCTA({
	children,
	onClick,
	className
}: {
	children: React.ReactNode;
	onClick?: () => void;
	className?: string;
}) {
	return (
		<Button
			onClick={onClick}
			className={cn(
				'group size-fit rounded-full bg-white p-1! px-0 py-0 shadow-lg/4 hover:bg-white',
				className
			)}
			variant="ghost"
		>
			<span className="block rounded-full px-4.5 py-1.75 transition-colors duration-300 group-hover:bg-neutral-100">
				{children}
			</span>
		</Button>
	);
}

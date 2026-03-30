import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function DeliveredWeekly() {
	return (
		<div className="bg-blue-950 py-20">
			<div className="flizz-container mx-auto flex w-full items-center justify-between gap-4 max-md:flex-col">
				<h2 className="flex-1 text-[clamp(1.0925rem,0.7143rem+1.5476vw,1.875rem)] text-white">
					World-class articles, delivered weekly.
				</h2>
				<div className="w-ful flex flex-1 items-center">
					<Input
						className="h-9.5 max-w-md rounded-none bg-white px-4 outline-none"
						placeholder="Enter your email"
					/>
					<Button className="h-10 rounded-none bg-green-400 px-6 font-semibold">
						Sign me up
					</Button>
				</div>
			</div>
		</div>
	);
}

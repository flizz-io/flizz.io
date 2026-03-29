import { Metadata } from 'next';

import { Service } from '@/types/services';

import data from '@/mock-data/services.json';
import ServiceCard from '@/components/features/pages/services/service-card';

const servicesData = data as Service[];

export const metadata: Metadata = {
	title: 'Our Expert Services',
	description: 'Explore our expert full-stack development services.'
};

export default function Servicepage() {
	return (
		<div className="flex min-h-screen w-full items-center justify-center py-20 md:py-32">
			<main className="flizz-container mx-auto">
				<h1 className="mb-12 text-center text-3xl font-bold text-gray-800">
					Our Expert <span className="text-blue-600">Services</span>
				</h1>

				<div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
					{servicesData.map((service, index) => (
						<ServiceCard
							key={index}
							service={service}
							index={index}
						></ServiceCard>
					))}
				</div>
			</main>
		</div>
	);
}

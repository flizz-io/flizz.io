import { Metadata } from 'next';

import {
	MissionSection,
	TopSection,
	ValuesSection
} from '@/components/features/pages/about';

export const metadata: Metadata = {
	title: 'About'
};

const AboutPage = () => {
	return (
		<div className="min-h-screen">
			<TopSection />
			<MissionSection />
			<ValuesSection />
		</div>
	);
};

export default AboutPage;

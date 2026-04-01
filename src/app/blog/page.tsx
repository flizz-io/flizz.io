import BannerBlog from '@/components/features/pages/blog/banner-blog';
import DeliveredWeekly from '@/components/features/pages/blog/delivered-weekly';
import ServiceBlog from '@/components/features/pages/blog/service-blog';
import WhichBetter from '@/components/features/pages/blog/which-better';

export const metadata = {
	title: 'Flizz Blog - Web & SaaS Development',
	description:
		'Learn web development, SaaS, and scalable app building with Flizz blog tutorials and insights.'
};
export default function Blogpage() {
	return (
		<div className="min-h-screen">
			<BannerBlog />
			<ServiceBlog />
			<DeliveredWeekly />
			<WhichBetter />
		</div>
	);
}

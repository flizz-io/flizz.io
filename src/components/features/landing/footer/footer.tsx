import { Twitter, Linkedin, Facebook } from 'lucide-react';
import Link from 'next/link';

const Footer = () => {
	return (
		<footer className="px-2.5">
			<div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-8 rounded-[32px] border border-gray-100 bg-white p-2.5 md:flex-row md:items-center md:p-12">
				<div className="max-w-sm space-y-6 max-md:mx-auto max-md:text-center">
					<div className="inline-block rounded-full border border-blue-100 bg-blue-50 px-6 py-2">
						<Link
							href={'/'}
							className="text-xl font-semibold text-blue-500"
						>
							Flizz
						</Link>
					</div>
					<p className="text-lg leading-relaxed text-gray-600">
						Streamline operations, boost productivity, and scale
						smarter with Flizz.
					</p>
				</div>

				<div className="flex flex-col gap-4 max-md:mx-auto md:items-end">
					<div className="flex gap-3">
						{[Twitter, Linkedin, Facebook].map((Icon, index) => (
							<div
								key={index}
								className="cursor-pointer rounded-lg border border-gray-200 p-2 transition-colors hover:bg-gray-50"
							>
								<Icon
									size={20}
									className="text-gray-600"
								/>
							</div>
						))}
					</div>
					<div className="space-y-1 text-right">
						<p className="font-medium text-gray-900">
							hello@Flizzo.com
						</p>
						<p className="font-medium text-gray-900">
							(123) 456-7890
						</p>
					</div>
				</div>
			</div>

			<div className="flizz-container mx-auto flex flex-col items-center justify-between gap-4 px-4 py-4 text-sm text-gray-500 md:flex-row">
				<div>
					Designed
					<span className="font-semibold"> By </span>
					<span className="font-semibold text-gray-900"> Flizz </span>
					<span className="font-semibold"> Developers</span>
				</div>

				<div className="flex items-center gap-4">
					<a
						href="#"
						className="hover:text-gray-800"
					>
						Blog
					</a>
					<a
						href="#"
						className="hover:text-gray-800"
					>
						Contact
					</a>
					<span className="text-gray-300">•</span>
					<a
						href="#"
						className="hover:text-gray-800"
					>
						Privacy
					</a>
					<a
						href="#"
						className="hover:text-gray-800"
					>
						Terms
					</a>
				</div>

				<div>© 2026 All rights reserved</div>
			</div>
		</footer>
	);
};

export default Footer;

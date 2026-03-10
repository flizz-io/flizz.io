import React from 'react';
import { Twitter, Linkedin, Facebook } from 'lucide-react';

const Footer = () => {
	return (
		<footer className=" bg-[#F9FAFB] font-sans">
			<div className="max-w-[1200px] mx-auto bg-white rounded-[32px] border border-gray-100 p-2.5 md:p-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-8 shadow-sm">
				<div className="space-y-6 max-w-sm max-md:text-center max-md:mx-auto">
					<div className="inline-block px-6 py-2 rounded-full border border-blue-100 bg-blue-50">
						<span className="text-blue-500 font-semibold text-xl">
							Flizz
						</span>
					</div>
					<p className="text-gray-600 text-lg leading-relaxed">
						Streamline operations, boost productivity, and scale
						smarter with Flizz.
					</p>
				</div>

				<div className="flex flex-col max-md:mx-auto md:items-end gap-4">
					<div className="flex gap-3">
						{[Twitter, Linkedin, Facebook].map((Icon, index) => (
							<div
								key={index}
								className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50 cursor-pointer transition-colors"
							>
								<Icon
									size={20}
									className="text-gray-600"
								/>
							</div>
						))}
					</div>
					<div className="text-right space-y-1">
						<p className="text-gray-900 font-medium">
							hello@Flizzo.com
						</p>
						<p className="text-gray-900 font-medium">
							(123) 456-7890
						</p>
					</div>
				</div>
			</div>

			<div className="flizz-container mx-auto py-4 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500 gap-4 px-4">
				<div>
					Designed
					<span className="font-semibold "> By </span>
					<span className="font-semibold text-gray-900"> Flizz </span>
					<span className="font-semibold "> Developers</span>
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

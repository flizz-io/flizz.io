import { Share2 } from 'lucide-react';
import Image from 'next/image';

import { Button } from '@/components/ui/button';

export default function BannerBlog() {
	return (
		<section className="relative w-full">
			<div className="relative mt-20 h-[500px] w-full">
				<Image
					src="/blog.svg"
					alt="Software company blog hero illustration"
					fill
					priority
					className="object-cover"
				/>
			</div>
			<main className="flizz-container absolute inset-0 mx-auto flex items-center justify-center">
				<div className="grid grid-cols-3 gap-10">
					<div className="col-span-2 space-y-5 max-lg:col-span-full">
						<h1 className="text-3xl font-bold text-white md:text-5xl">
							Flizz blog
						</h1>
						<p className="text-white">
							Flizz builds modern websites and scalable
							applications for businesses, while delivering expert
							insights, tutorials, and the latest trends in web
							and SaaS development.
						</p>

						<div className="relative w-fit">
							<div className="flex w-fit items-center gap-3">
								<div className="group relative">
									<Button
										variant="ghost"
										className="border border-white p-5"
									>
										<Share2 className="text-white group-hover:text-blue-800" />
									</Button>

									{/* Hover Menu */}
									<div className="absolute top-1 left-15 hidden rounded-md bg-white shadow-lg group-hover:block">
										<ul className="flex text-sm text-gray-700">
											<li className="px-4 py-2 hover:bg-gray-100">
												<a
													href="https://www.facebook.com/"
													target="_blank"
													rel="noopener noreferrer"
												>
													Facebook
												</a>
											</li>

											<li className="px-4 py-2 hover:bg-gray-100">
												<a
													href="https://twitter.com/"
													target="_blank"
													rel="noopener noreferrer"
												>
													Twitter
												</a>
											</li>

											<li className="px-4 py-2 hover:bg-gray-100">
												<a
													href="https://www.linkedin.com/"
													target="_blank"
													rel="noopener noreferrer"
												>
													LinkedIn
												</a>
											</li>
										</ul>
									</div>
								</div>

								<p className="font-medium text-white">
									Share 3.5k
								</p>
							</div>
						</div>
					</div>
					<div className="col-span-1 flex flex-col gap-4 max-lg:col-span-full">
						<div className="group relative overflow-hidden rounded-xl border border-blue-500/50 bg-white/10 p-6 transition-all duration-300">
							<div className="flex items-center justify-between">
								<div>
									<h3 className="text-xl font-bold tracking-tight text-blue-400">
										Fizz.io
									</h3>
									<p className="mt-1 text-sm text-gray-400">
										Professional Service Platform
									</p>
								</div>
								<div className="flex h-10 w-10 items-center justify-center rounded-lg border border-blue-500/20 bg-blue-500/10 transition-transform group-hover:scale-110">
									<span className="text-xs font-bold text-blue-400">
										Fz
									</span>
								</div>
							</div>
						</div>

						<div className="group relative overflow-hidden rounded-xl border border-emerald-500/50 bg-white/10 p-6 transition-all duration-300">
							<div className="flex items-center justify-between">
								<div>
									<h3 className="text-xl font-bold tracking-tight text-emerald-400">
										Shamil
									</h3>
									<p className="mt-1 text-sm text-gray-400">
										Digital Business Solution
									</p>
								</div>
								<div className="flex h-10 w-10 items-center justify-center rounded-lg border border-emerald-500/20 bg-emerald-500/10 transition-transform group-hover:scale-110">
									<span className="text-xs font-bold text-emerald-400">
										SH
									</span>
								</div>
							</div>
						</div>
					</div>
				</div>
			</main>
		</section>
	);
}

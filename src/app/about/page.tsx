import { Metadata } from 'next';

export const metadata: Metadata = {
	title: 'About'
};

const AboutPage = () => {
	return (
		<div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
			<main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between bg-white px-16 py-32 sm:items-start dark:bg-black">
				<h1 className="max-w-xs text-3xl leading-10 font-semibold tracking-tight text-black dark:text-zinc-50">
					This is the about page.
				</h1>
			</main>
		</div>
	);
};

export default AboutPage;

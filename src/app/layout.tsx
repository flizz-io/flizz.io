import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { ReactNode } from 'react';

import { TooltipProvider } from '@/ui/tooltip';
import { Toaster } from '@/ui/sonner';

const geistSans = Geist({
	variable: '--font-geist-sans',
	subsets: ['latin']
});

const geistMono = Geist_Mono({
	variable: '--font-geist-mono',
	subsets: ['latin']
});

export const metadata: Metadata = {
	title: {
		default: 'Fizz.io',
		template: '%s | Fizz.io'
	},
	description: "Your Technology Partner for What's Next",
	icons: {
		icon: '/favicon.ico',
		shortcut: '/favicon.ico',
		apple: '/favicon.ico'
	}
};

const RootLayout = ({
	children
}: Readonly<{
	children: ReactNode;
}>) => {
	return (
		<html lang="en">
			<body
				className={`${geistSans.variable} ${geistMono.variable} antialiased`}
			>
				<TooltipProvider>
					{children}
					<Toaster position="bottom-right" />
				</TooltipProvider>
			</body>
		</html>
	);
};

export default RootLayout;

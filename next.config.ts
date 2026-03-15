import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
	images: {
		remotePatterns: [
			{
				protocol: 'https',
				hostname: 'plus.unsplash.com',
				pathname: '/**'
			},
			{
				protocol: 'https',
				hostname: 'images.unsplash.com',
				pathname: '/**'
			},
			{
				protocol: 'https',
				hostname: 'randomuser.me',
				pathname: '/**'
			},
			{
				protocol: 'https',
				hostname: 'i.pravatar.cc',
				pathname: '/**'
			}
		]
	}
};

// export default nextConfig;

export default nextConfig;

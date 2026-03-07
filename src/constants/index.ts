// Contants
const ENVIRONEMENT = process.env.ENVIRONEMENT || 'development';
const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3300';
const API_BASE_URL =
	process.env.NEXT_PUBLIC_API_BASE_URL || 'https://flizz.io/api/v1';
const API_TIMEOUT_DURATION =
	process.env.NEXT_PUBLIC_API_TIMEOUT_DURATION || 10000; // 10 seconds

export { ENVIRONEMENT, APP_URL, API_BASE_URL, API_TIMEOUT_DURATION };

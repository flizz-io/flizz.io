import { API_BASE_URL, API_TIMEOUT_DURATION } from '@/constants';
import type { ApiServiceConfig } from '@/lib/api-service';

export default {
	apiBaseUrl: API_BASE_URL || '',
	options: {
		timeoutDuration: Number(API_TIMEOUT_DURATION),
		autoRetry: true,
		retries: 2,
		retryDelay: 700,
		toastErrors: true,
		returnFullResponse: false,
		enableLogging: process.env.NODE_ENV === 'development'
	}
} satisfies ApiServiceConfig;

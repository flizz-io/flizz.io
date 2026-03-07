import apiServiceConfig from '../../../api-service.config'; // TODO:: Refactor the import path for apiServiceConfig
import { ApiServiceConfigInternal } from './types';

export const config: ApiServiceConfigInternal = {
	apiBaseUrl: apiServiceConfig.apiBaseUrl || '', // || process.env.API_BASE_URL || '',
	options: {
		timeoutDuration: apiServiceConfig?.options?.timeoutDuration || 10000, // || Number(process.env.TIMEOUT_DURATION)
		autoRetry: apiServiceConfig?.options.autoRetry || false,
		retries: apiServiceConfig?.options?.retries || 2,
		retryDelay: apiServiceConfig?.options?.retryDelay || 500,
		toastErrors: apiServiceConfig?.options?.toastErrors || false,
		returnFullResponse:
			apiServiceConfig?.options?.returnFullResponse || false,
		enableLogging: apiServiceConfig?.options?.enableLogging || false
	}
};

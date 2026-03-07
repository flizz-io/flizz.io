import { AxiosRequestConfig, AxiosResponse, AxiosError } from 'axios';

import {
	axiosInstance
	// getAccessToken
} from './utils';
import { ApiServiceRequest, ApiServiceResponse } from './types';

/**
 * Optional interceptor
 */
axiosInstance.interceptors.request.use(
	async (config) => config,
	(error) => Promise.reject(error)
);

/**
 * Main API service: Type-safe, promise-based API service
 * - Attaches token when config.token=true (via next-auth getSession)
 * - Accepts AbortSignal via config.signal (axios supports signal)
 * - Returns a predictable ApiResponse<T>
 */
export const apiService = async <Response, Payload = unknown>(
	request: ApiServiceRequest<Payload>
): Promise<ApiServiceResponse<Response>> => {
	const {
		method,
		url,
		payload,
		config = {
			token: false
		}
	} = request;

	// console.log('00. apiService request: ', request);

	try {
		const headers: Record<string, string> = {
			...(config?.headers as Record<string, string> | undefined)
		};

		// Attach token if needed
		if (config?.token) {
			// const session = await getAccessToken(config?.context);

			// const access_token = (
			// 	session as { user?: { access_token?: string } } | null
			// )?.user?.access_token;
			// if (access_token) headers.Authorization = `Bearer ${access_token}`;

			// eslint-disable-next-line no-console
			console.log(
				'apiService: token requested but getAccessToken is currently disabled'
			);
		}

		const axiosConfig: AxiosRequestConfig = {
			...config,
			headers
		};

		let apiResponse: AxiosResponse<Response>;

		if (method === 'get' || method === 'delete') {
			apiResponse = await axiosInstance[method]<Response>(
				url,
				axiosConfig
			);
		} else {
			apiResponse = await axiosInstance[method]<Response>(
				url,
				payload as Payload,
				axiosConfig
			);
		}

		return {
			result: apiResponse.data,
			error: null,
			status: apiResponse.status
		};
	} catch (err) {
		const error = err as AxiosError<{ message?: string }>;
		return {
			result: null,
			error:
				error.response?.data?.message ??
				error.message ??
				'Unknown error occurred',
			status: error.response?.status ?? null
		};
	}
};

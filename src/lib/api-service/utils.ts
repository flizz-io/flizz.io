import axios, { AxiosInstance } from 'axios';
// import { Session } from 'next-auth';
// import { getSession, GetSessionParams } from 'next-auth/react';

import { config } from './config';
import { MakeApiRequestUrlProps } from './types';

/**
 * Central axios instance used across the app.
 * - baseURL from api-service.config.ts
 * - timeout duration from same config to avoid hanging requests
 */
const axiosInstance: AxiosInstance = axios.create({
	baseURL: config.apiBaseUrl,
	timeout: config.options?.timeoutDuration // optional safeguard
});

/**
 * Extract bearer token from session
 * TODO:: Proposed auto-detect client vs server
 */
// const getAccessToken = async (
// 	context?: GetSessionParams
// ): Promise<Session | null> => {
// 	let accessToken: Session | null = null;
// 	try {
// 		accessToken = await getSession(context);
// 	} catch (err) {
// 		console.error('getAccessToken error: ', err);
// 	}
// 	return accessToken;
// };

/**
 * Function for logging console if logging is enabled.
 */
const apiServiceLog = (msg: string, meta?: unknown) => {
	// color-coded log to visually separate messages
	// eslint-disable-next-line no-console
	console.log(`%c[API] ${msg}`, 'color:#06b6d4;font-weight:600', meta ?? '');
};

const makeApiRequestUrl = (props: MakeApiRequestUrlProps): string => {
	let url: string = props?.url ?? '';

	if (props?.params && typeof props?.params === 'object') {
		let questionPushed = false;
		let hasParams = false;

		Object.keys(props?.params).forEach((key) => {
			if (
				props?.params &&
				typeof props?.params[key] !== 'undefined' &&
				props?.params[key]?.toString()?.trim() !== ''
			) {
				if (!questionPushed) {
					url += '?';
					questionPushed = true;
				}
				if (hasParams) {
					url += `&`;
				}
				url += `${key}=${props?.params[key] ?? ''}`;
				hasParams = true;
			}
		});
	}

	return url;
};

export { axiosInstance, apiServiceLog, makeApiRequestUrl };

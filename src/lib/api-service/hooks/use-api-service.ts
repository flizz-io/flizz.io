'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { isAxiosError, isCancel } from 'axios';
import { toast } from 'sonner';

import { apiService } from '../core';
import { config } from '../config';
import {
	ApiServiceRequest,
	ApiServiceResponse,
	UseApiServiceOptions,
	UseApiServiceReturnData
} from '../types';
import { apiServiceLog } from '../utils';

/**
 * useApiService
 *
 * Features:
 * - Progress tracking (upload, download & merged)
 * - Request cancellation via AbortController
 * - Retry with exponential backoff (only on network/axios errors)
 * - Toast notifications
 * - Dev-only debug logs
 */
export const useApiService = <Response, Payload = unknown>(
	opts?: UseApiServiceOptions
): UseApiServiceReturnData<Response, Payload> => {
	const options = { ...config.options, ...(opts ?? {}) };

	const [result, setResult] = useState<Response | null>(null);
	const [error, setError] = useState<string | null>(null);
	const [loading, setLoading] = useState(false);
	const [status, setStatus] = useState<number | null>(null);
	const [isCancelled, setIsCancelled] = useState(false);

	// ✅ Progress states
	const [progressUpload, setProgressUpload] = useState(0);
	const [progressDownload, setProgressDownload] = useState(0);
	const [progress, setProgress] = useState(0);

	const controllerRef = useRef<AbortController | null>(null);

	const log = useCallback(
		(message: string, meta?: unknown) => {
			if (options.enableLogging) apiServiceLog(message, meta);
		},
		[options.enableLogging]
	);

	const cancel = useCallback(() => {
		if (controllerRef.current) {
			controllerRef.current.abort();
			setIsCancelled(true);
			setLoading(false);
			setProgress(0);
			setProgressUpload(0);
			setProgressDownload(0);
			log('⚠️ Request cancelled');
		}
	}, [log]);

	const execute = useCallback(
		async (
			req: ApiServiceRequest<Payload>
		): Promise<ApiServiceResponse<Response>> => {
			setLoading(true);
			setError(null);
			setResult(null);
			setProgress(0);
			setProgressUpload(0);
			setProgressDownload(0);
			setIsCancelled(false);
			setStatus(null);

			const controller = new AbortController();
			controllerRef.current = controller;

			let attempt = 0;

			while (attempt <= options.retries) {
				try {
					log(
						`Request → ${req.method.toUpperCase()} ${req.url} (try ${
							attempt + 1
						})`
					);

					// merge signal into config passed to apiService
					const callRequest: ApiServiceRequest<Payload> = {
						...req,
						config: {
							...(req.config ?? {}),
							signal: controller.signal,
							onUploadProgress: (event) => {
								if (event.total) {
									const percent = Math.round(
										(event.loaded * 100) / event.total
									);
									setProgressUpload(percent);
									setProgress(
										Math.round(
											(percent + progressDownload) / 2
										)
									);
								}
							},
							onDownloadProgress: (event) => {
								if (event.total) {
									const percent = Math.round(
										(event.loaded * 100) / event.total
									);
									setProgressDownload(percent);
									setProgress(
										Math.round(
											(percent + progressUpload) / 2
										)
									);
								}
							}
						}
					};
					const response = await apiService<Response, Payload>(
						callRequest
					);

					setStatus(response.status);

					// ✅ API returned successfully (not network-level)
					if (response.error === null) {
						setResult(response.result);
						setLoading(false);
						setProgress(100);
						setProgressUpload(100);
						setProgressDownload(100);
						log(`✅ Success → ${req.url}`, {
							status: response.status
						});
						return response;
					}

					// 🚫 API responded with an error → don't retry
					setError(response.error);
					setLoading(false);
					setProgress(100);
					if (options.toastErrors)
						toast.error(response.error ?? 'API request failed');
					log(`🚫 API Error → ${req.url}`, { error: response.error });
					return response;
				} catch (err: unknown) {
					// 🟡 If aborted → no retry
					if (
						controller.signal.aborted ||
						isCancel(err) ||
						(err instanceof DOMException &&
							err.name === 'AbortError')
					) {
						setError('Request cancelled');
						setIsCancelled(true);
						setLoading(false);
						setProgress(0);
						setProgressUpload(0);
						setProgressDownload(0);
						log(`⚠️ Aborted → ${req.url}`);
						return {
							result: null,
							error: 'Request cancelled',
							status: null
						};
					}

					// 🟢 Retry only on network/axios errors
					if (isAxiosError(err)) {
						const isNetworkError =
							!err.response &&
							(err.code === 'ECONNABORTED' ||
								err.message.includes('Network Error'));

						if (
							isNetworkError &&
							options.autoRetry &&
							attempt < options.retries
						) {
							attempt++;
							const delayMs =
								options.retryDelay * 2 ** (attempt - 1);
							log(
								`🌐 Network error, retrying in ${delayMs}ms (attempt ${attempt})`
							);
							await new Promise((res) =>
								setTimeout(res, delayMs)
							);
							continue;
						}
					}

					// 🚫 All other errors → no retry
					setError(
						isAxiosError(err)
							? err.message
							: err instanceof Error
								? err.message
								: 'Unexpected error'
					);
					setLoading(false);
					if (options.toastErrors)
						toast.error(
							'Request failed: ' + (err as Error).message
						);
					log(`❌ Failed → ${req.url}`, err);
					return {
						result: null,
						error: (err as Error).message,
						status: null
					};
				}
			}

			return {
				result: null,
				error: 'Max retries reached without success',
				status: null
			};
		},
		[
			log,
			options.autoRetry,
			options.retries,
			options.retryDelay,
			options.toastErrors,
			progressDownload,
			progressUpload
		]
	);

	useEffect(() => {
		return () => {
			if (controllerRef.current) controllerRef.current.abort();
		};
	}, []);

	return {
		execute,
		cancel,
		result,
		error,
		loading,
		// progressUpload,
		// progressDownload,
		progress,
		status,
		isCancelled
	};
};

import { AxiosRequestConfig } from 'axios';
// import { GetSessionParams } from 'next-auth/react';

/**
 * Type declarations
 */
type ApiServiceMethodType = 'get' | 'post' | 'put' | 'patch' | 'delete';

interface ApiServiceRequestConfig extends AxiosRequestConfig {
	/**
	 * If true, try to attach bearer token from next-auth session.
	 * If you do SSR and have session in server context prefer passing headers with token.
	 */
	token?: boolean;
	/**
	 * Optional context forwarded to getSession() when token=true.
	 * Usually you pass nothing on client, or `context` in getServerSideProps.
	 */
	// context?: GetSessionParams; // TODO:: Disabled for now since getSession is disabled
	/**
	 * Additional custom headers
	 */
	headers?: Record<string, string> | undefined;
}

interface ApiServiceRequestBase {
	url: string; // path excluding baseURL e.g. '/orders'
	config?: ApiServiceRequestConfig;
}

type ApiServiceRequest<Payload> =
	| (ApiServiceRequestBase & {
			method: 'get' | 'delete';
			payload?: never; // DOCU:: GET/DELETE cannot have body
	  })
	| (ApiServiceRequestBase & {
			method: 'post' | 'put' | 'patch';
			payload: Payload; // DOCU:: Required for methods that send body
	  });

/**
 * Consistent API response shape returned by apiService.
 */
interface ApiServiceResponse<Response> {
	result: Response | null;
	error: string | null;
	status: number | null;
}

/**
 * Public options for the useApiService hook.
 */
interface UseApiServiceOptions {
	autoRetry?: boolean; // global default for retries
	retries?: number; // how many retries (default)
	retryDelay?: number; // base ms delay for exponential backoff
	toastErrors?: boolean; // show toast on error
	returnFullResponse?: boolean; // whether execute returns full Axios-like response (raw)
	enableLogging?: boolean; // dev-only console logging
}

/**
 * Type of Config for api-service.config.ts file
 */
interface ApiServiceConfig {
	apiBaseUrl: string;
	options?: {
		timeoutDuration?: number;
	} & UseApiServiceOptions;
}

/**
 * Type config for internal library config.ts file
 */
type ApiServiceConfigInternal = Omit<ApiServiceConfig, 'options'> & {
	options: Required<NonNullable<ApiServiceConfig['options']>>;
};

type UseApiServiceExecute<Response, Payload = unknown> = (
	req: ApiServiceRequest<Payload>
) => Promise<ApiServiceResponse<Response>>;
/**
 * Hook return type
 */
interface UseApiServiceReturnData<Response, Payload = unknown> {
	execute: UseApiServiceExecute<Response, Payload>;
	cancel: () => void;
	result: Response | null;
	error: string | null;
	status: number | null;
	loading: boolean;
	// progressUpload: number;
	// progressDownload: number;
	progress: number;
	isCancelled: boolean;
}

type MakeApiRequestUrlParams = {
	[x: string]: string | number | boolean | object | null | undefined;
};

interface MakeApiRequestUrlProps {
	url: string;
	params?: MakeApiRequestUrlParams;
}

export {
	type ApiServiceMethodType,
	type ApiServiceRequestConfig,
	type ApiServiceRequest,
	type ApiServiceResponse,
	type UseApiServiceOptions,
	type ApiServiceConfig,
	type ApiServiceConfigInternal,
	type UseApiServiceExecute,
	type UseApiServiceReturnData,
	type MakeApiRequestUrlParams,
	type MakeApiRequestUrlProps
};

interface Options {
    token: string,
    language: string = 'en'
}

/**
 * Generic API response wrapper.
 * @template T - The type of the data payload.
 */
export interface ApiResponse<T = unknown> {
  success: boolean;
  data: T;
  message?: string;
}

export {
    Options,
    ApiResponse
}
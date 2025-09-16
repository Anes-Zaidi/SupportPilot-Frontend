// Replace namespace with regular functions
export function createSuccessResponse<T>(data: T, message?: string): ApiResponseType<T> {
  return {
    success: true,
    data,
    message,
  };
}

export function createErrorResponse<T>(...messages: string[]): ApiResponseType<T> {
  return {
    success: false,
    error: messages.join(" "),
  };
}

/** @deprecated Use createSuccessResponse and createErrorResponse instead */
export namespace ApiResponse {
  export function success<T>(data: T): ApiResponseType<T> {
    return createSuccessResponse(data);
  }

  export function error<T>(...messages: string[]): ApiResponseType<T> {
    return createErrorResponse(...messages);
  }
}

export type ApiResponseType<T> = {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
};

// Export ApiResult as an alias for ApiResponseType for backward compatibility
export type ApiResult<T> = ApiResponseType<T>;
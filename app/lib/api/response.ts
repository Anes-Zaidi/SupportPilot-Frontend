export namespace ApiResponse {
  export function success<T>(data: T): ApiResponseType<T> {
    return {
      success: true,
      data,
    };
  }

  export function error<T>(...messages: string[]): ApiResponseType<T> {
    return {
      success: false,
      error: messages.join(" "),
    };
  }
}

export type ApiResponseType<T> = {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
};
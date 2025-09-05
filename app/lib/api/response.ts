export namespace ApiResponse {
  export function success<T>(data: T): ApiResult<T> {
    return {
      success: true,
      data,
    };
  }

  export function error<T>(...messages: string[]): ApiResult<T> {
    return {
      success: false,
      error: messages.join(" "),
    };
  }
}

export type ApiResult<T> =
  | {
      success: true;
      data: T;
    }
  | {
      success: false;
      error: string;
    };

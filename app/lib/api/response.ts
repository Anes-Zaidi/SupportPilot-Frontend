export class ApiResponse<T> {
    static success<T>(data: T, message = 'Success'): ApiResponse<T> {
      return {
        success: true,
        data,
        message,
      };
    }
  
    static error<T = null>(message = 'Error', error?: string): ApiResponse<T> {
      return {
        success: false,
        message,
        error,
      };
    }
  }


export type ApiResponseType<T> = {
    success: boolean;
    data?: T;
    message?: string;
    error?: string;
}
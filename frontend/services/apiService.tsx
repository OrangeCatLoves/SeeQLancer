import axios, { AxiosRequestConfig } from "axios";

interface ApiResponse<T> {
  success: boolean;
  data: T | null;
  message: string;
}

export async function createApiRequest<T>(
  url: string,
  method: "GET" | "POST" | "PUT" | "DELETE",
  showNotification?: (message: string, severity: "error" | "success") => void, // function to display notification in case of error
  body?: Record<string, unknown>,
  config?: AxiosRequestConfig
): Promise<T | null> {
  try {
    const response = await axios({
      url,
      method,
      data: body,
      ...config,
    });
    const responseData: ApiResponse<T> = response.data;
    if (!responseData.success) {
      if (showNotification)
        showNotification(responseData.message || "An error occurred", "error");
      return null;
    }
    return responseData.data;
  } catch (error: unknown) {
    let errorMessage = "An unexpected error occurred";
    if (axios.isAxiosError(error)) {
      errorMessage = error.response?.data?.message || "API error occurred";
    } else if (error instanceof Error) {
      errorMessage = error.message;
    }
    if (showNotification) showNotification(errorMessage, "error");
    return null;
  }
}

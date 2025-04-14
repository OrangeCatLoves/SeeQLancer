package server.dto;

/**
 * Generic API response wrapper for standardizing API responses.
 */
public class ApiResponse<T> {

    private boolean success;
    private T data;
    private String message;

    /**
     * Constructs an ApiResponse with the specified attributes.
     *
     * @param success Flag indicating success or failure.
     * @param data Data payload of the response.
     * @param message Informational message about the response.
     */
    public ApiResponse(boolean success, T data, String message) {
        this.success = success;
        this.data = data;
        this.message = message;
    }

    /**
     * Returns whether the request was successful.
     *
     * @return True if successful, false otherwise.
     */
    public boolean isSuccess() {
        return success;
    }

    /**
     * Returns the data contained in the response.
     *
     * @return Data payload.
     */
    public T getData() {
        return data;
    }

    /**
     * Returns the informational message associated with the response.
     *
     * @return Response message.
     */
    public String getMessage() {
        return message;
    }
}

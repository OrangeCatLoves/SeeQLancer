import React, { act } from "react";
import { render, waitFor, screen } from "@testing-library/react";
import axios from "axios";
import { createApiRequest } from "./apiService";
import {
  NotificationProvider,
  NotificationType,
  useNotification,
} from "@/context/NotificationContext";

jest.mock("axios");
let notifyFn: jest.Mock;

const mockedAxios = axios as unknown as jest.Mock;

const TestWrapper = ({
  onCall,
}: {
  onCall: (
    showNotification: (message: string, type?: NotificationType) => void
  ) => void;
}) => {
  const { showNotification } = useNotification();
  React.useEffect(() => {
    onCall(showNotification);
  }, [onCall, showNotification]);
  return <div>Test wrapper</div>;
};

describe("createApiRequest() test", () => {
  beforeEach(() => {
    notifyFn = jest.fn();
  });

  it("Calls API and returns data on success", async () => {
    (mockedAxios as jest.Mock).mockResolvedValueOnce({
      data: { success: true, data: { test: "sample value" }, message: "" },
    });
    const result = await createApiRequest<{ test: string }>(
      "/api/test",
      "GET",
      notifyFn
    );
    expect(result).toEqual({ test: "sample value" });
    expect(notifyFn).not.toHaveBeenCalled();
  });

  it("Calls API and displays notification on API level failure", async () => {
    mockedAxios.mockResolvedValueOnce({
      data: { success: false, data: null, message: "API error occurred" },
    });
    const result = await createApiRequest("/api/test", "GET", notifyFn);
    expect(result).toBeNull();
    expect(notifyFn).toHaveBeenCalledWith("API error occurred", "error");
  });

  it("Displays notification when axios exception occurs", async () => {
    const error = new Error("Server exploded");
    mockedAxios.mockRejectedValueOnce(error);
    const result = await createApiRequest("/api/test", "GET", notifyFn);
    expect(result).toBeNull();
    expect(notifyFn).toHaveBeenCalledWith("Server exploded", "error");
  });

  it("Displays error notification in a component", async () => {
    const onCall = jest.fn();
    render(
      <NotificationProvider>
        <TestWrapper onCall={onCall} />
      </NotificationProvider>
    );
    await waitFor(() => {
      expect(onCall).toHaveBeenCalledWith(expect.any(Function));
    });
    const showNotification = onCall.mock.calls[0][0];
    await act(async () => {
      showNotification("Hello world", "success");
    });
    const notificationSnackbar = await screen.findByText("Hello world");
    expect(notificationSnackbar).toBeInTheDocument();
  });
});

import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import { NotificationProvider, useNotification } from "./NotificationContext";
import userEvent from "@testing-library/user-event";

const TestComponent = () => {
  const { showNotification } = useNotification();
  return (
    <button onClick={() => showNotification("Test Message", "success")}>
      Show Notification
    </button>
  );
};

describe("NotificationContext test", () => {
  it("Displays a notification when showNotification is called", async () => {
    render(
      <NotificationProvider>
        <TestComponent />
      </NotificationProvider>
    );

    await userEvent.click(
      screen.getByRole("button", { name: /show notification/i })
    );

    expect(await screen.findByText("Test Message")).toBeInTheDocument();
    expect(screen.getByRole("alert")).toHaveClass("MuiAlert-filledSuccess");
    await waitFor(
      () => {
        expect(screen.queryByText("Test Message")).not.toBeInTheDocument();
      },
      { timeout: 3000 }
    );
  });
});

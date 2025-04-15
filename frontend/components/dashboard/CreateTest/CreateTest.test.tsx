import React from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import CreateTest from "./CreateTest";
import { DBMS } from "@/types";
import { NotificationProvider } from "@/context/NotificationContext";

const mockDatabase1 = {
  databaseId: 1,
  title: "Database 1",
  dbms: DBMS.duckdb,
  hostname: "",
  port: "",
};
const mockDatabase2 = {
  databaseId: 2,
  title: "Database 2",
  dbms: DBMS.sqlite3,
  hostname: "",
  port: "",
};

jest.mock("@/services/apiService", () => ({
  createApiRequest: jest.fn(() => [mockDatabase1, mockDatabase2]),
}));

describe("CreateTest Component", () => {
  it("renders without crashing", () => {
    const test = {
      testId: 1,
      testName: "",
      oracle: "NOREC",
      database: mockDatabase1,
      timeout: 1,
      numTries: 100,
      randomSeed: 14,
      numThreads: 1,
      maxExpressionDepth: 3,
    };
    const setTest = jest.fn();

    const queryClient = new QueryClient();

    render(
      <QueryClientProvider client={queryClient}>
        <NotificationProvider>
          <CreateTest test={test} setTest={setTest} />
        </NotificationProvider>
      </QueryClientProvider>
    );

    expect(
      screen.getByRole("textbox", {
        name: /test name/i,
      })
    );
  });

  it("updates the test name when input changes", () => {
    const test = {
      testId: 1,
      testName: "",
      oracle: "NOREC",
      database: mockDatabase1,
      timeout: 1,
      numTries: 100,
      randomSeed: 14,
      numThreads: 1,
      maxExpressionDepth: 3,
    };
    const setTest = jest.fn();

    const queryClient = new QueryClient();

    render(
      <QueryClientProvider client={queryClient}>
        <NotificationProvider>
          <CreateTest test={test} setTest={setTest} />
        </NotificationProvider>
      </QueryClientProvider>
    );

    const testNameInput = screen.getByLabelText("Test Name");

    fireEvent.change(testNameInput, { target: { value: "New Test Name" } });

    expect(setTest).toHaveBeenCalledWith({
      ...test,
      testName: "New Test Name",
    });
  });

  it("updates the selected DBMS when changed", async () => {
    const test = {
      testId: 1,
      testName: "",
      oracle: "NOREC",
      database: mockDatabase1,
      timeout: 1,
      numTries: 100,
      randomSeed: 14,
      numThreads: 1,
      maxExpressionDepth: 3,
    };
    const setTest = jest.fn();

    const queryClient = new QueryClient();

    render(
      <QueryClientProvider client={queryClient}>
        <NotificationProvider>
          <CreateTest test={test} setTest={setTest} />
        </NotificationProvider>
      </QueryClientProvider>
    );

    const dbmsSelect = screen.getByLabelText("Select DBMS");

    fireEvent.mouseDown(dbmsSelect);

    const dbmsOption = await screen.findByText("Database 2");

    fireEvent.click(dbmsOption);

    await waitFor(() => {
      expect(setTest).toHaveBeenCalledWith({
        ...test,
        database: mockDatabase2,
        oracle: "NoREC",
      });
    });
  });
});

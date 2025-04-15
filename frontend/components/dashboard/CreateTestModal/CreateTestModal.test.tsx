import React from "react";
import { render, screen } from "@testing-library/react";
import CreateTestModal from "./CreateTestModal";
import { DBMS } from "@/types";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { NotificationProvider } from "@/context/NotificationContext";

describe("CreateTestModal Component", () => {
  it("renders the modal when isOpen is true", () => {
    const mockHandleModalClose = jest.fn();
    const mockSetTest = jest.fn();
    const mockCreateTestMutation = {
      mutate: jest.fn(),
      mutateAsync: jest.fn(),
      data: undefined,
      error: null,
      isError: false as const,
      isLoading: false as const,
      isSuccess: false as const,
      isIdle: true as const,
      isPending: false as const,
      failureCount: 0,
      failureReason: null,
      isPaused: false as const,
      submitted: false as const,
      status: "idle" as const,
      reset: jest.fn(),
      variables: undefined,
      context: undefined,
      submittedAt: 1,
    };

    const queryClient = new QueryClient();

    render(
      <QueryClientProvider client={queryClient}>
        <NotificationProvider>
          <CreateTestModal
            isOpen={true}
            handleModalClose={mockHandleModalClose}
            test={{
              testId: 1,
              testName: "",
              oracle: "NOREC",
              database: {
                databaseId: 1,
                title: "",
                hostname: "",
                port: "",
                dbms: DBMS.duckdb,
              },
              timeout: 1,
              numTries: 100,
              randomSeed: 14,
              numThreads: 1,
              maxExpressionDepth: 3,
            }}
            setTest={mockSetTest}
            createTestMutation={mockCreateTestMutation}
          />
        </NotificationProvider>
      </QueryClientProvider>
    );

    expect(screen.getByText(/Create Tests/i)).toBeInTheDocument();
  });

  it("does not render the modal when isOpen is false", () => {
    const mockHandleModalClose = jest.fn();
    const mockSetTest = jest.fn();
    const mockCreateTestMutation = {
      mutate: jest.fn(),
      mutateAsync: jest.fn(),
      data: undefined,
      error: null,
      isError: false as const,
      isLoading: false as const,
      isSuccess: false as const,
      isIdle: true as const,
      isPending: false as const,
      failureCount: 0,
      failureReason: null,
      isPaused: false as const,
      submitted: false as const,
      status: "idle" as const,
      reset: jest.fn(),
      variables: undefined,
      context: undefined,
      submittedAt: 1,
    };

    render(
      <CreateTestModal
        isOpen={false}
        handleModalClose={mockHandleModalClose}
        test={{
          testId: 1,
          testName: "",
          oracle: "NOREC",
          database: {
            databaseId: 1,
            title: "",
            hostname: "",
            port: "",
            dbms: DBMS.duckdb,
          },
          timeout: 1,
          numTries: 100,
          randomSeed: 14,
          numThreads: 1,
          maxExpressionDepth: 3,
        }}
        setTest={mockSetTest}
        createTestMutation={mockCreateTestMutation}
      />
    );

    expect(screen.queryByText(/Create Tests/i)).not.toBeInTheDocument();
  });

  it("canSubmit button is disabled when testName is empty", () => {
    const mockHandleModalClose = jest.fn();
    const mockSetTest = jest.fn();
    const mockCreateTestMutation = {
      mutate: jest.fn(),
      mutateAsync: jest.fn(),
      data: undefined,
      error: null,
      isError: false as const,
      isLoading: false as const,
      isSuccess: false as const,
      isIdle: true as const,
      isPending: false as const,
      failureCount: 0,
      failureReason: null,
      isPaused: false as const,
      submitted: false as const,
      status: "idle" as const,
      reset: jest.fn(),
      variables: undefined,
      context: undefined,
      submittedAt: 1,
    };

    const queryClient = new QueryClient();
    render(
      <QueryClientProvider client={queryClient}>
        <NotificationProvider>
          <CreateTestModal
            isOpen={true}
            handleModalClose={mockHandleModalClose}
            test={{
              testId: 1,
              testName: "",
              oracle: "NOREC",
              database: {
                databaseId: 1,
                title: "",
                hostname: "",
                port: "",
                dbms: DBMS.duckdb,
              },
              timeout: 1,
              numTries: 100,
              randomSeed: 14,
              numThreads: 1,
              maxExpressionDepth: 3,
            }}
            setTest={mockSetTest}
            createTestMutation={mockCreateTestMutation}
          />
        </NotificationProvider>
      </QueryClientProvider>
    );

    expect(
      screen.getByRole("button", { name: /Save and Run/i })
    ).toBeDisabled();
  });

  it("save and run button is clicked", () => {
    const mockHandleModalClose = jest.fn();
    const mockSetTest = jest.fn();
    const mockCreateTestMutation = {
      mutate: jest.fn(),
      mutateAsync: jest.fn(),
      data: undefined,
      error: null,
      isError: false as const,
      isLoading: false as const,
      isSuccess: false as const,
      isIdle: true as const,
      isPending: false as const,
      failureCount: 0,
      failureReason: null,
      isPaused: false as const,
      submitted: false as const,
      status: "idle" as const,
      reset: jest.fn(),
      variables: undefined,
      context: undefined,
      submittedAt: 1,
    };

    const queryClient = new QueryClient();

    render(
      <QueryClientProvider client={queryClient}>
        <NotificationProvider>
          <CreateTestModal
            isOpen={true}
            handleModalClose={mockHandleModalClose}
            test={{
              testId: 1,
              testName: "Test Name",
              oracle: "NOREC",
              database: {
                databaseId: 1,
                title: "",
                hostname: "",
                port: "",
                dbms: DBMS.duckdb,
              },
              timeout: 1,
              numTries: 100,
              randomSeed: 14,
              numThreads: 1,
              maxExpressionDepth: 3,
            }}
            setTest={mockSetTest}
            createTestMutation={mockCreateTestMutation}
          />
        </NotificationProvider>
      </QueryClientProvider>
    );

    const saveAndRunButton = screen.getByRole("button", {
      name: /Save and Run/i,
    });
    saveAndRunButton.click();

    expect(mockCreateTestMutation.mutate).toHaveBeenCalled();
  });
});

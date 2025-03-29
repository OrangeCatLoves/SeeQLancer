import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import TestRunDetails from "./TestRunDetails";
import { DBMS, TEST_STATUS, TestRun } from "@/types";
import { QueryClient, QueryClientProvider, UseMutationResult } from "@tanstack/react-query";

const defaultTestRun: TestRun = {
    testId: 202,
    testName: "Mock Test",
    status: TEST_STATUS.IN_PROGRESS,
    database: { 
      dbms: DBMS.postgres,
      title: "Postgres DB",
      databaseId: 1,
      hostname: "localhost",
      port: "5432",
      username: "user",
      password: "pass"
    },
    numBugs: 2,
    startTime: 1000,
    endTime: 2000,
    numSuccessfulActions: 4,
    numUnsuccessfulActions: 1,
    numTries: 3,
    oracle: "SQL",
    numThreads: 2,
    timeoutSeconds: 120,
    randomSeed: 456,
};

// Mock parseUnixTimestamp and calculateDuration utilities
jest.mock("@/utilities", () => ({
  parseUnixTimestamp: jest.fn((ts) => `Parsed ${ts}`),
  calculateDuration: jest.fn(() => "10s"),
}));

// Mock useNotification
jest.mock("@/context/NotificationContext", () => ({
  useNotification: () => ({
    showNotification: jest.fn(),
  }),
}));

describe("TestRunDetails Component", () => {
  const queryClient = new QueryClient();
  
  const stopTestMutationMock = {
    mutate: jest.fn(),
    isLoading: false,
  } as unknown as UseMutationResult<unknown, Error, number, unknown>;

  const renderComponent = (testRun: TestRun) => {
    return render(
      <QueryClientProvider client={queryClient}>
        <TestRunDetails testRun={testRun} stopTestMutation={stopTestMutationMock} />
      </QueryClientProvider>
    );
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders test run details correctly", () => {
    renderComponent(defaultTestRun);

    // Check header and test name
    expect(screen.getByText("Test Details")).toBeInTheDocument();
    expect(screen.getByText("Mock Test")).toBeInTheDocument();

    // passes queries should show 4/5
    expect(screen.getByText("4/5")).toBeInTheDocument();
    // progress percentage should be 80%
    expect(screen.getByText("80%")).toBeInTheDocument();

    // check that details are correct
    expect(screen.getByText("STARTED")).toBeInTheDocument();
    expect(screen.getByText("Parsed 1000")).toBeInTheDocument();
    expect(screen.getByText("ENDED")).toBeInTheDocument();
    expect(screen.getByText("Parsed 2000")).toBeInTheDocument();
    expect(screen.getByText("NUM TRIES")).toBeInTheDocument();
    expect(screen.getByText("3")).toBeInTheDocument();
    expect(screen.getByText("ORACLE")).toBeInTheDocument();
    expect(screen.getByText("SQL")).toBeInTheDocument();
    expect(screen.getByText("THREADS")).toBeInTheDocument();
    expect(screen.getByText("2")).toBeInTheDocument();
    expect(screen.getByText("TIMEOUT")).toBeInTheDocument();
    // since 120 seconds, duration should be "2m"
    expect(screen.getByText("2m")).toBeInTheDocument();
  });

  it('shows "Stop test" button when status is IN_PROGRESS and calls stopTestMutation.mutate on click', () => {
    renderComponent(defaultTestRun);

    const stopButton = screen.getByRole("button", { name: /stop test/i });
    expect(stopButton).toBeInTheDocument();

    fireEvent.click(stopButton);
    expect(stopTestMutationMock.mutate).toHaveBeenCalledWith(defaultTestRun.testId);
  });

  it('shows "Run test" button when test status is not IN_PROGRESS', () => {
    // change the test status to COMPLETED
    const completedTestRun = { ...defaultTestRun, status: TEST_STATUS.COMPLETED };
    renderComponent(completedTestRun);

    const runButton = screen.getByRole("button", { name: /run test/i });
    expect(runButton).toBeInTheDocument();
  });
});

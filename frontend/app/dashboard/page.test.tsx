// dashboard.page.test.tsx
import React from "react";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { NotificationProvider } from "@/context/NotificationContext";
import Dashboard from "./page";
import { createApiRequest } from "@/services/apiService";
import { API_URLS } from "@/constants";
import { DBMS, TEST_STATUS, TestRun } from "@/types";

// Mock CreateTestModal
jest.mock("@/components/dashboard/CreateTestModal/CreateTestModal", () => {
  const MockCreateTestModal = () => <div>Create Test Modal</div>;
  return {
    __esModule: true,
    default: MockCreateTestModal,
  };
});

const queryClient = new QueryClient();

const sampleTestRuns: TestRun[] = [
  {
    testId: 1,
    testName: "Test One",
    startTime: 1000,
    endTime: 2000,
    status: TEST_STATUS.COMPLETED,
    numSuccessfulActions: 5,
    numUnsuccessfulActions: 0,
    numBugs: 0,
    oracle: "NOREC",
    database: {
      databaseId: 1,
      title: "Default DuckDB",
      dbms: DBMS.duckdb,
      hostname: "",
      port: "",
      username: "",
      password: "",
    },
    numTries: 1,
    numThreads: 1,
    timeoutSeconds: 60,
    randomSeed: 123,
  },
  {
    testId: 2,
    testName: "Test Two",
    startTime: 3000,
    endTime: 4000,
    status: TEST_STATUS.IN_PROGRESS,
    numSuccessfulActions: 2,
    numUnsuccessfulActions: 1,
    numBugs: 1,
    oracle: "NOREC",
    database: {
      databaseId: 2,
      title: "Default DuckDB",
      dbms: DBMS.duckdb,
      hostname: "",
      port: "",
      username: "",
      password: "",
    },
    numTries: 2,
    numThreads: 1,
    timeoutSeconds: 120,
    randomSeed: 456,
  },
];

// Helper function for a deferred promise
const deferred = <T,>() => {
  let resolve!: (value: T | PromiseLike<T>) => void;
  let reject!: (reason?: unknown) => void;

  const promise = new Promise<T>((res, rej) => {
    resolve = res;
    reject = rej;
  });

  return { promise, resolve, reject };
};

// Mock API request
jest.mock("@/services/apiService", () => ({
  createApiRequest: jest.fn(),
}));

describe("Dashboard Page Integration Tests", () => {
  beforeEach(() => {
    (createApiRequest as jest.Mock).mockReset();
    (createApiRequest as jest.Mock).mockImplementation((url) => {
      if (url === API_URLS.tests.get) {
        return Promise.resolve(sampleTestRuns);
      }
      if (url === API_URLS.bugs.get) {
        return Promise.resolve([]);
      }
      return Promise.resolve({});
    });
  });

  const renderDashboard = () =>
    render(
      <NotificationProvider>
        <QueryClientProvider client={queryClient}>
          <Dashboard />
        </QueryClientProvider>
      </NotificationProvider>
    );

  it("renders Dashboard header and Create Test button", async () => {
    renderDashboard();

    // Check header and button
    expect(
      screen.getByRole("heading", { name: /dashboard/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /create test/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /recent test runs/i })
    ).toBeInTheDocument();

    // Wait for test run data to load; since "Test One" appears in multiple places,
    await waitFor(() => {
      expect(screen.getAllByText(/test one/i).length).toBeGreaterThan(0);
    });
  });

  it("displays a loading indicator while fetching test runs", async () => {
    const deferredPromise = deferred();
    (createApiRequest as jest.Mock).mockImplementationOnce((url) => {
      if (url === API_URLS.tests.get) {
        return deferredPromise.promise;
      }
      if (url === API_URLS.bugs.get) {
        return Promise.resolve([]);
      }
      return Promise.resolve({});
    });

    renderDashboard();
    const progressBars = screen.getAllByRole("progressbar");
    expect(progressBars.length).toBeGreaterThan(0);

    // Resolve the deferred promise so data loads
    deferredPromise.resolve(sampleTestRuns);
    await waitFor(() => {
      expect(screen.getAllByText(/test one/i).length).toBeGreaterThan(0);
    });
  });

  it("renders test runs when available", async () => {
    renderDashboard();
    await waitFor(() => {
      expect(screen.getAllByText(/test one/i).length).toBeGreaterThan(0);
      expect(screen.getByText(/test two/i)).toBeInTheDocument();
    });
  });

  it("displays EmptyState when no test runs are returned", async () => {
    (createApiRequest as jest.Mock).mockImplementation((url) => {
      if (url === API_URLS.tests.get) {
        return Promise.resolve([]);
      }
      if (url === API_URLS.bugs.get) {
        return Promise.resolve([]);
      }
      return Promise.resolve({});
    });

    renderDashboard();

    await waitFor(() => {
      expect(screen.getByText(/no tests found/i)).toBeInTheDocument();
      expect(
        screen.getByText(/start by creating a new test/i)
      ).toBeInTheDocument();
    });
  });

  it("opens CreateTestModal when Create Test button is clicked", async () => {
    renderDashboard();

    const createTestButton = screen.getByRole("button", {
      name: /create test/i,
    });
    userEvent.click(createTestButton);

    await waitFor(() => {
      expect(screen.getByText(/create test modal/i)).toBeInTheDocument();
    });
  });

  it("updates selected test run details when a TestRunCard is clicked", async () => {
    renderDashboard();

    await waitFor(() => {
      // Ensure both test runs are rendered
      expect(screen.getAllByText(/test two/i).length).toBeGreaterThan(0); // Test Two renders first due to latest test first ordering
      expect(screen.getByText(/test two/i)).toBeInTheDocument();
    });

    // To scope the search for the TestRunDetails panel, find the "Test Details" heading
    const detailsHeader = screen.getByText(/test details/i);
    const detailsPanel = detailsHeader.parentElement;
    // Initially, the TestRunDetails panel should show "Test Two"
    expect(within(detailsPanel!).getByText(/test two/i)).toBeInTheDocument();

    // Click on the TestRunCard for "Test One"
    userEvent.click(screen.getByText(/test one/i));

    // Wait for the details panel to update to "Test One"
    await waitFor(() => {
      expect(within(detailsPanel!).getByText(/test one/i)).toBeInTheDocument();
    });
  });
});

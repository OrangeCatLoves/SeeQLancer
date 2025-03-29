import React from "react";
import { render, screen } from "@testing-library/react";
import MetricRow from "./MetricRow";

const fakeBugsData = [
  {
    bugId: "23",
    bugTitle: null,
    testId: "8",
    testTitle: "testing ",
    isActive: true,
    label: {
      labelId: 1,
      color: "#1F519B",
      description: "",
      value: "FirstLabel",
    },
    severity: null,
    test: {
      testId: 8,
      testName: "testing ",
      startTime: 1743238584,
      endTime: null,
      status: "IN_PROGRESS",
      numSuccessfulActions: 0,
      numUnsuccessfulActions: 0,
      numBugs: 3,
      oracle: "NOREC",
      database: {
        databaseId: null,
        title: "Default DuckDB",
        dbms: "duckdb",
        hostname: "",
        port: "",
        username: "",
        password: "",
      },
      numThreads: 1,
      timeoutSeconds: -1,
      numTries: 100,
      randomSeed: -1,
    },
    queries: null,
    schema: null,
    stackTrace: null,
  },
  {
    bugId: "24",
    bugTitle: null,
    testId: "8",
    testTitle: "testing ",
    isActive: true,
    label: {
      labelId: 2,
      color: "#F46362",
      description: "",
      value: "SecondLabel",
    },
    severity: null,
    test: {
      testId: 8,
      testName: "testing ",
      startTime: 1743238584,
      endTime: null,
      status: "IN_PROGRESS",
      numSuccessfulActions: 0,
      numUnsuccessfulActions: 0,
      numBugs: 3,
      oracle: "NOREC",
      database: {
        databaseId: null,
        title: "Default DuckDB",
        dbms: "duckdb",
        hostname: "",
        port: "",
        username: "",
        password: "",
      },
      numThreads: 1,
      timeoutSeconds: -1,
      numTries: 100,
      randomSeed: -1,
    },
    queries: null,
    schema: null,
    stackTrace: null,
  },
  {
    bugId: "25",
    bugTitle: null,
    testId: "8",
    testTitle: "testing ",
    isActive: false,
    label: {
      labelId: 1,
      color: "#1F519B",
      description: "",
      value: "FirstLabel",
    },
    severity: null,
    test: {
      testId: 8,
      testName: "testing ",
      startTime: 1743238584,
      endTime: null,
      status: "IN_PROGRESS",
      numSuccessfulActions: 0,
      numUnsuccessfulActions: 0,
      numBugs: 3,
      oracle: "NOREC",
      database: {
        databaseId: null,
        title: "Default DuckDB",
        dbms: "duckdb",
        hostname: "",
        port: "",
        username: "",
        password: "",
      },
      numThreads: 1,
      timeoutSeconds: -1,
      numTries: 100,
      randomSeed: -1,
    },
    queries: null,
    schema: null,
    stackTrace: null,
  },
  {
    bugId: "26",
    bugTitle: null,
    testId: "8",
    testTitle: "testing ",
    isActive: true,
    label: {
      labelId: 1,
      color: "#1F519B",
      description: "",
      value: "FirstLabel",
    },
    severity: null,
    test: {
      testId: 8,
      testName: "testing ",
      startTime: 1743238584,
      endTime: null,
      status: "IN_PROGRESS",
      numSuccessfulActions: 0,
      numUnsuccessfulActions: 0,
      numBugs: 3,
      oracle: "NOREC",
      database: {
        databaseId: null,
        title: "Default DuckDB",
        dbms: "duckdb",
        hostname: "",
        port: "",
        username: "",
        password: "",
      },
      numThreads: 1,
      timeoutSeconds: -1,
      numTries: 100,
      randomSeed: -1,
    },
    queries: null,
    schema: null,
    stackTrace: null,
  },
];

const getQueryDataMock = jest.fn();

jest.mock("@tanstack/react-query", () => ({
  useQueryClient: () => ({
    getQueryData: getQueryDataMock,
  }),
}));

describe("MetricRow Component", () => {
  beforeEach(() => {
    jest.clearAllMocks(); // Clear mocks before each test
  });

  it("renders the metrics correctly", () => {
    getQueryDataMock.mockReturnValue(fakeBugsData); // Mock with fake data

    render(<MetricRow />);

    // Assert "NEW BUGS" metric
    expect(screen.getByText("NEW BUGS")).toBeInTheDocument();
    expect(screen.getByText("3")).toBeInTheDocument(); // 3 active bugs

    // Assert "UNRESOLVED BUGS" metric
    expect(screen.getByText("UNRESOLVED BUGS")).toBeInTheDocument();
    expect(screen.getByText("3/4")).toBeInTheDocument(); // 3 unresolved out of 4 total

    // Assert "TOP ISSUES" metric
    expect(screen.getByText("TOP ISSUES")).toBeInTheDocument();
    expect(screen.getByText("FirstLabel:")).toBeInTheDocument(); // Top issue label
    expect(screen.getByText("66.67%")).toBeInTheDocument(); // Percentage for UI
    expect(screen.getByText("SecondLabel:")).toBeInTheDocument(); // Second top issue label
    expect(screen.getByText("33.33%")).toBeInTheDocument(); // Percentage for UI
  });

  it("renders 'Currently no bugs' when there is no data", () => {
    getQueryDataMock.mockReturnValue([]); // Mock with empty data

    render(<MetricRow />);

    // Assert "Currently no bugs" message
    expect(screen.getByText("Currently no bugs")).toBeInTheDocument();
  });
});

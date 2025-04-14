import { render, screen } from "@testing-library/react";
import { BugType, DBMS, TEST_STATUS } from "@/types";
import BugStatCard from "./BugStatCard";
import userEvent from "@testing-library/user-event";

const mockBug: BugType = {
  bugId: 2,
  bugTitle: null,
  testId: 1,
  testTitle: "Duck DB Test",
  isActive: true,
  label: null,
  severity: null,
  test: {
    testId: 1,
    testName: "Duck DB Test",
    startTime: 1743005465,
    endTime: 1743005472,
    status: TEST_STATUS.COMPLETED,
    numSuccessfulActions: 0,
    numUnsuccessfulActions: 0,
    numBugs: 10,
    oracle: "NOREC",
    database: {
      databaseId: -1,
      title: "Default DuckDB",
      dbms: DBMS.duckdb,
      hostname: "",
      port: "",
      username: "",
      password: "",
    },
    numThreads: 8,
    timeoutSeconds: -1,
    numTries: 10,
    randomSeed: -1,
  },
  schema: "TEST_SCHEMA",
  stackTrace: "test stack trace",
};

describe("BugStatCard test", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it("Renders the BugStatCard correctly", async () => {
    render(<BugStatCard bug={mockBug} />);
    expect(screen.getByText(/test #1: duck db test/i)).toBeInTheDocument();
    expect(screen.getByText(/dbms/i)).toBeInTheDocument();
    expect(screen.getByText(/duckdb/i)).toBeInTheDocument();
    expect(screen.getByText(/oracle/i)).toBeInTheDocument();
    expect(screen.getByText(/norec/i)).toBeInTheDocument();
    expect(screen.getByText(/seed/i)).toBeInTheDocument();
    expect(screen.getByText(/\-1/i)).toBeInTheDocument();
    expect(screen.getByText(/test stack trace/i)).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /view stack trace/i })
    ).toBeInTheDocument();
  });

  it("Opens the stack trace modal correctly", async () => {
    render(<BugStatCard bug={mockBug} />);
    const stackTraceButton = screen.getByRole("button", {
      name: /view stack trace/i,
    });
    await userEvent.click(stackTraceButton);
    expect(
      screen.getByRole("heading", { name: /stack trace/i })
    ).toBeInTheDocument();
    expect(screen.getAllByText(/test stack trace/i)).toHaveLength(2);
  });
});

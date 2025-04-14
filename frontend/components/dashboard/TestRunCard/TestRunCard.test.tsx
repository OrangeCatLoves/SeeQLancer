import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import TestRunCard from "./TestRunCard";
import { DBMS, TEST_STATUS, TestRun } from "@/types";
import { MenuProps } from "@mui/material";

const mockTestRun: TestRun = {
  testId: 101,
  testName: "Mock Test Run",
  status: TEST_STATUS.IN_PROGRESS,
  database: {
    dbms: DBMS.sqlite3,
    title: "Default DB",
    databaseId: 1,
    hostname: "localhost",
    port: "4232",
    username: "user",
    password: "pass",
  },
  numBugs: 5,
  startTime: 0,
  endTime: 10,
  numSuccessfulActions: 0,
  numUnsuccessfulActions: 0,
  numTries: 1,
  oracle: "N/A",
  numThreads: 1,
  timeoutSeconds: 60,
  randomSeed: 123,
};

// Mock CustomMenu component(the one with 3 dots)
jest.mock("../../common/CustomMenu/CustomMenu", () => {
  function MockCustomMenu({ open, children }: MenuProps) {
    return open ? <div data-testid="custom-menu">{children}</div> : null;
  }
  return {
    __esModule: true,
    default: MockCustomMenu,
  };
});

// Mock the calculateDuration function (used to calculate the duration of the Mock test run)
jest.mock("@/utilities/utilities", () => ({
  calculateDuration: jest.fn(() => "10s"),
}));

describe("Test for TestRunCard Component", () => {
  it("renders card details correctly for an in progress test", () => {
    const onStopMock = jest.fn();
    const onDeleteMock = jest.fn();

    render(
      <TestRunCard
        testRun={mockTestRun}
        selectedTestRun={null}
        active={true}
        onStop={onStopMock}
        onDelete={onDeleteMock}
      />
    );

    // Check that key details are rendered
    expect(screen.getByText("Mock Test Run")).toBeInTheDocument();
    expect(screen.getByText("Test ID")).toBeInTheDocument();
    expect(screen.getByText("101")).toBeInTheDocument();
    expect(screen.getByText("sqlite3")).toBeInTheDocument();
    expect(screen.getByText("Default DB")).toBeInTheDocument();
    expect(screen.getByText("10s")).toBeInTheDocument();
    // Verify the status chip
    expect(screen.getByText("In progress")).toBeInTheDocument();
    // Check that circular progress is there
    expect(screen.getByRole("progressbar")).toBeInTheDocument();
  });

  it('opens the menu and calls "onStop" when the "Stop test" item is clicked', () => {
    const onStopMock = jest.fn();
    const onDeleteMock = jest.fn();

    render(
      <TestRunCard
        testRun={mockTestRun}
        selectedTestRun={null}
        active={true}
        onStop={onStopMock}
        onDelete={onDeleteMock}
      />
    );

    // Clicking the IconButton should open the menu
    const moreButton = screen.getByRole("button", { name: /more/i });
    fireEvent.click(moreButton);

    // Menu should be open and show both stop/delete options for an in progress test
    expect(screen.getByTestId("custom-menu")).toBeInTheDocument();
    expect(screen.getByText("Stop test")).toBeInTheDocument();
    expect(screen.getByText("Delete test")).toBeInTheDocument();

    // Click the stop test, we need to make sure it is called with correct testId
    fireEvent.click(screen.getByText("Stop test"));
    expect(onStopMock).toHaveBeenCalledWith(mockTestRun.testId);
  });

  // Test for stop/delete for a completed test
  it('opens the menu and calls "onDelete" when the "Delete test" item is clicked for a non in-progress test', () => {
    const onStopMock = jest.fn();
    const onDeleteMock = jest.fn();
    // Create a testRun with completed status
    const testRunCompleted = { ...mockTestRun, status: TEST_STATUS.COMPLETED };

    render(
      <TestRunCard
        testRun={testRunCompleted}
        selectedTestRun={null}
        active={true}
        onStop={onStopMock}
        onDelete={onDeleteMock}
      />
    );

    // Open menu
    const moreButton = screen.getByRole("button", { name: /more/i });
    fireEvent.click(moreButton);

    // Stop test should not be there since test is completed
    expect(screen.queryByText("Stop test")).not.toBeInTheDocument();
    expect(screen.getByText("Delete test")).toBeInTheDocument();

    // Clickint delete test, we should make sure onDelete is called with the testId
    fireEvent.click(screen.getByText("Delete test"));
    expect(onDeleteMock).toHaveBeenCalledWith(testRunCompleted.testId);
  });
});

import { render, screen } from "@testing-library/react";
import BugMenu from "./BugMenu";
import { BugType, DBMS, TEST_STATUS } from "@/types";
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
};

describe("BugMenu test", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it("Renders the BugMenu correctly", () => {
    render(
      <BugMenu
        selectedBug={mockBug}
        anchorEl={null}
        isOpen={true}
        handleClose={jest.fn()}
        handleDeleteBug={jest.fn()}
        handleMarkResolved={jest.fn()}
      />
    );
    expect(screen.getByRole("menuitem", { name: /edit/i })).toBeInTheDocument();
    expect(
      screen.getByRole("menuitem", {
        name: /delete/i,
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", {
        name: /mark resolved/i,
      })
    ).toBeInTheDocument();
  });

  it("Renders the BugMenu with no editing allowed correctly", () => {
    // Do not allow editing a bug when the user is inside the BugAnalysis page, so we conditionally set it here
    render(
      <BugMenu
        allowEdit={false}
        selectedBug={mockBug}
        anchorEl={null}
        isOpen={true}
        handleClose={jest.fn()}
        handleDeleteBug={jest.fn()}
        handleMarkResolved={jest.fn()}
      />
    );
    expect(
      screen.getByRole("menuitem", {
        name: /delete/i,
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", {
        name: /mark resolved/i,
      })
    ).toBeInTheDocument();
  });

  it("Renders the correct Mark Completed option depending on Bug status", () => {
    render(
      <BugMenu
        selectedBug={{ ...mockBug, isActive: false }}
        anchorEl={null}
        isOpen={true}
        handleClose={jest.fn()}
        handleDeleteBug={jest.fn()}
        handleMarkResolved={jest.fn()}
      />
    );
    expect(
      screen.getByRole("button", {
        name: /mark unresolved/i, // since the Bug is resolved, the option should be to make it unresolved
      })
    ).toBeInTheDocument();
  });

  it("Calls handlers when options are clicked", async () => {
    const handleMarkResolved = jest.fn();
    const handleEditBugModalOpen = jest.fn();
    const handleDeleteBug = jest.fn();

    render(
      <BugMenu
        selectedBug={mockBug}
        anchorEl={null}
        isOpen={true}
        handleClose={jest.fn()}
        handleDeleteBug={handleDeleteBug}
        handleMarkResolved={handleMarkResolved}
        handleEditBugModalOpen={handleEditBugModalOpen}
      />
    );

    const editButton = screen.getByRole("menuitem", { name: /edit/i });
    const deleteButton = screen.getByRole("menuitem", {
      name: /delete/i,
    });
    const markResolvedButton = screen.getByRole("button", {
      name: /mark resolved/i,
    });

    await userEvent.click(editButton);
    expect(handleEditBugModalOpen).toHaveBeenCalled();

    await userEvent.click(deleteButton);
    expect(handleDeleteBug).toHaveBeenCalled();

    await userEvent.click(markResolvedButton);
    expect(handleMarkResolved).toHaveBeenCalled();
  });
});

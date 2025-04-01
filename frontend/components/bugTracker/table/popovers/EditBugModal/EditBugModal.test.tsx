import { fireEvent, render, screen } from "@testing-library/react";
import { BugType, DBMS, LabelType, TEST_STATUS } from "@/types";
import EditBugModal from "./EditBugModal";
import { useState } from "react";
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

const mockLabels: LabelType[] = [
  {
    labelId: 1,
    color: "#D9012E",
    description: "Mock description 1",
    value: "Mock title 1",
  },
  {
    labelId: 2,
    color: "#D9012E",
    description: "Mock description 2",
    value: "Mock title 2",
  },
];

const handleEditBug = jest.fn();

const EditBugModalWrapper = () => {
  const [bug, setBug] = useState<BugType | null>(mockBug);
  return (
    <EditBugModal
      selectedBug={bug!}
      setSelectedBug={setBug}
      isOpen={true}
      handleClose={jest.fn()}
      handleEditBug={handleEditBug}
      labels={mockLabels}
    />
  );
};

describe("EditBugModal test", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it("Renders the EditBugModal correctly", () => {
    render(<EditBugModalWrapper />);
    expect(
      screen.getByRole("textbox", {
        name: /title/i,
      })
    ).toBeInTheDocument();
    expect(screen.getByTestId("select-severity")).toBeInTheDocument(); // severity dropdown
    expect(screen.getByTestId("select-status")).toBeInTheDocument(); // active status dropdown
    expect(screen.getByTestId("select-label")).toBeInTheDocument(); // label dropdown
    expect(
      screen.getByRole("button", {
        name: /cancel/i,
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", {
        name: /save/i,
      })
    ).toBeInTheDocument();
  });

  it("Save button is disabled when the user input is empty", () => {
    render(<EditBugModalWrapper />);
    expect(
      screen.getByRole("button", {
        name: /save/i,
      })
    ).toBeDisabled();
  });

  it("Displays the input fields correctly", async () => {
    render(<EditBugModalWrapper />);
    const titleTextField = screen.getByRole("textbox", { name: /title/i });
    await userEvent.clear(titleTextField);
    await userEvent.type(titleTextField, "New bug title");

    const severityDropdown = screen.getAllByRole("combobox")[0];
    fireEvent.mouseDown(severityDropdown);
    const trivialOption = await screen.findByText(
      "Trivial",
      {},
      { timeout: 1000 }
    );
    fireEvent.click(trivialOption);

    const statusDropdown = screen.getAllByRole("combobox")[1];
    fireEvent.mouseDown(statusDropdown);
    const resolvedOption = await screen.findByText("Resolved");
    fireEvent.click(resolvedOption);

    const labelDropdown = screen.getAllByRole("combobox")[2];
    fireEvent.mouseDown(labelDropdown);
    const labelOption = await screen.findByText(/mock title 1/i);
    fireEvent.click(labelOption);

    expect(titleTextField).toHaveValue("New bug title");
    expect(screen.getByRole("button", { name: /save/i })).toBeEnabled();
  });
});

import { render, screen } from "@testing-library/react";
import { BugType, DBMS, LabelType, TEST_STATUS } from "@/types";
import EditBugModal from "./EditBugModal";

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

describe("EditBugModal test", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it("Renders the EditBugModal correctly", () => {
    render(
      <EditBugModal
        selectedBug={mockBug}
        setSelectedBug={jest.fn()}
        isOpen={true}
        handleClose={jest.fn()}
        handleEditBug={handleEditBug}
        labels={mockLabels}
      />
    );
    // no testing code yet, log the ui
    screen.logTestingPlaygroundURL();
  });
});

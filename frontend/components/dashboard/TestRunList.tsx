import React, { useEffect } from "react";
import { Box } from "@mui/material";
import TestRunCard, { TestRun } from "./TestRunCard";

interface TestRunListProps {
  testRuns?: TestRun[]; // Made optional for fallback
  selectedTestRun: TestRun | null;
  setSelectedTestRun: (run: TestRun) => void;
  onStop: (testId: string) => void;
  onDelete: (testId: string) => void;
}

const TestRunList: React.FC<TestRunListProps> = ({
  testRuns,
  selectedTestRun,
  setSelectedTestRun,
  onStop,
  onDelete,
}) => {
  console.log("TestRunList data:", testRuns);
    // Define dummy test data
    const dummyTestRuns: TestRun[] = [
      {
        id: "#A1B2C3",
        status: "In progress",
        dbms: "PSQL",
        bugsFound: 5,
        duration: "1h 54m",
        passedQueries: "20/100",
        progress: 20,
        started: "9 Feb 4.40pm",
        ended: "",
        oracle: "NoRec",
      },
      {
        id: "#D4E5F6",
        status: "Completed",
        dbms: "MySQL",
        bugsFound: 3,
        duration: "45m",
        passedQueries: "50/100",
        progress: 50,
        started: "3 Mar 9.00am",
        ended: "3 Mar 9.45am",
        oracle: "NoRec",
      },
    ];
  
    // Use dummy data if testRuns is undefined or empty
    const runsToDisplay = testRuns && testRuns.length > 0 ? testRuns : dummyTestRuns;

    useEffect(() => {
      if (!selectedTestRun && runsToDisplay.length > 0) {
        setSelectedTestRun(runsToDisplay[0]);
      }
    }, [selectedTestRun, runsToDisplay, setSelectedTestRun]);
    
  return (
    <Box
      sx={{
        width: "100%",
        maxHeight: "100%",
        overflowY: "auto",
        overflowX: "hidden",
        pr: 2,
        scrollbarWidth: "none",
        "&::-webkit-scrollbar": { display: "none" },
      }}
    >
      {runsToDisplay.map((testRun) => (
        <TestRunCard
          key={testRun.id}
          testRun={testRun}
          active={selectedTestRun?.id === testRun.id}
          onClick={() => setSelectedTestRun(testRun)}
          onStop={onStop}
          onDelete={onDelete}
        />
      ))}
    </Box>
  );
};

export default TestRunList;

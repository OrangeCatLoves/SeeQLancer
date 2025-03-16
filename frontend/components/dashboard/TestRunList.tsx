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
        id: "dummy1",
        status: "In progress",
        dbms: "DummyDBMS",
        bugsFound: 2,
        duration: "30m",
        passedQueries: "15/100",
        progress: 15,
        started: "2025/03/14 09:00",
        ended: "",
        oracle: "DummyOracle",
      },
      {
        id: "dummy2",
        status: "Completed",
        dbms: "DummyDBMS",
        bugsFound: 1,
        duration: "20m",
        passedQueries: "50/100",
        progress: 50,
        started: "2025/03/14 08:00",
        ended: "2025/03/14 08:20",
        oracle: "DummyOracle",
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

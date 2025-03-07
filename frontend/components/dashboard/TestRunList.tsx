import React from "react";
import { Box } from "@mui/material";
import TestRunCard, { TestRun } from "./TestRunCard";

interface TestRunListProps {
  selectedTestRun: TestRun | null;
  setSelectedTestRun: (run: TestRun) => void;
}

// Example data (you can move this out or fetch from an API)
const testRuns: TestRun[] = [
  {
    id: "#A1B2C3",
    status: "In progress",
    dbms: "PSQL",
    bugsFound: 5,
    duration: "1h 54m",
    passedQueries: "20/100",
    progress: 20,
    started: "9 Feb 4.40pm",
    ended: "9 Feb 5.34pm",
    oracle: "Oracle",
  },
  {
    id: "#D4E5F6",
    status: "Completed",
    dbms: "MySQL",
    bugsFound: 3,
    duration: "45m",
    passedQueries: "30/100",
    progress: 50,
    started: "10 Feb 3.20pm",
    ended: "10 Feb 4.05pm",
    oracle: "Oracle",
  },
  {
    id: "#G7H8I9",
    status: "Failed",
    dbms: "SQLite",
    bugsFound: 0,
    duration: "1h 10m",
    passedQueries: "10/100",
    progress: 10,
    started: "11 Feb 2.00pm",
    ended: "11 Feb 2.50pm",
    oracle: "Oracle",
  },
  {
    id: "#J1K2L3",
    status: "Completed",
    dbms: "MySQL",
    bugsFound: 3,
    duration: "45m",
    passedQueries: "25/100",
    progress: 60,
    started: "12 Feb 1.10pm",
    ended: "12 Feb 1.55pm",
    oracle: "Oracle",
  },
];

const TestRunList: React.FC<TestRunListProps> = ({
  selectedTestRun,
  setSelectedTestRun,
}) => {
  return (
    <Box
      sx={{
        width: 803,
        maxHeight: "100%",
        overflowY: "auto",
        overflowX: "hidden",
        pr: 2,
        scrollbarWidth: "none",
        "&::-webkit-scrollbar": { display: "none" },
      }}
    >
      {testRuns.map((testRun) => (
        <TestRunCard
          key={testRun.id}
          testRun={testRun}
          active={selectedTestRun?.id === testRun.id}
          onClick={() => setSelectedTestRun(testRun)}
        />
      ))}
    </Box>
  );
};

export default TestRunList;

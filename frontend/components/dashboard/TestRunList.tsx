import React from "react";
import { Box } from "@mui/material";
import TestRunCard, { TestRun } from "./TestRunCard";

interface TestRunListProps {
  testRuns: TestRun[];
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
          onStop={onStop}
          onDelete={onDelete}
        />
      ))}
    </Box>
  );
};

export default TestRunList;

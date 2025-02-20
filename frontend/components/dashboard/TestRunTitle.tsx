import React, { useState } from "react";
import {
  Box,
  Grid,
  Typography,
  Button,
  LinearProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import TestRunCard, { TestRun } from "./TestRunCard";

// Test run data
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

const TestRunsTitle: React.FC = () => {
  const [selectedTestRun, setSelectedTestRun] = useState<TestRun | null>(null);

  const handleClose = () => {
    setSelectedTestRun(null);
  };

  return (
    <Box sx={{ p: 2 }}>
      <Typography variant="h4" gutterBottom>
        Recent Test Runs
      </Typography>
      <Grid container spacing={2}>
        {/* Left Column: Fixed-width, scrollable list of test run cards */}
        <Grid item>
          <Box
            sx={{
              width: 1050,
              maxHeight: "70vh",
              overflowY: "auto",
              overflowX: "hidden",
              pr: 2,
              scrollbarWidth: "none",
              "&::-webkit-scrollbar": { display: "none" },
            }}>
            {testRuns.map((testRun) => (
              <TestRunCard
                key={testRun.id}
                testRun={testRun}
                active={selectedTestRun?.id === testRun.id}
                onClick={() => setSelectedTestRun(testRun)}
              />
            ))}
          </Box>
        </Grid>
      </Grid>

      {/* Test Details Popup Dialog */}
      <Dialog open={!!selectedTestRun} onClose={handleClose}>
        <DialogTitle>Test Details</DialogTitle>
        <DialogContent
          sx={{
            p: "24px",
            width: 300,
            height: 534,
          }}>
          {selectedTestRun && (
            <Box>
              {/* Header Section: Only display the test run ID */}
              <Box
                sx={{
                  width: 260,
                  height: 64,
                  mb: 2,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                }}>
                <Typography variant="h6" sx={{ color: "#777777" }}>
                  {selectedTestRun.id}
                </Typography>
              </Box>
              {/* Spacer of 24px */}
              <Box sx={{ height: 24 }} />
              {/* Passed Queries & Progress Bar Section */}
              <Box sx={{ height: 74, mb: 2 }}>
                <Typography variant="body1" sx={{ color: "#757575" }}>
                  PASSED QUERIES:
                </Typography>
                <Typography variant="body1" sx={{ mb: 1 }}>
                  {selectedTestRun.passedQueries}
                </Typography>
                <Box sx={{ display: "flex", alignItems: "center" }}>
                  <Box sx={{ width: "80%", mr: 1 }}>
                    <LinearProgress
                      variant="determinate"
                      value={selectedTestRun.progress}
                    />
                  </Box>
                  <Box sx={{ minWidth: 35 }}>
                    <Typography variant="body2" color="text.secondary">
                      {`${selectedTestRun.progress}%`}
                    </Typography>
                  </Box>
                </Box>
              </Box>
              {/* Spacer of 24px */}
              <Box sx={{ height: 24 }} />
              {/* Details Box: Two-column grid for additional details */}
              <Box sx={{ width: 260, height: 170 }}>
                <Grid container spacing={2}>
                  {/* Left Column */}
                  <Grid item xs={6}>
                    <Box sx={{ mb: 2 }}>
                      <Typography variant="body2" sx={{ color: "#757575" }}>
                        STARTED
                      </Typography>
                      <Typography variant="body1" sx={{ color: "black" }}>
                        {selectedTestRun.started}
                      </Typography>
                    </Box>
                    <Box sx={{ mb: 2 }}>
                      <Typography variant="body2" sx={{ color: "#757575" }}>
                        BUGS FOUND
                      </Typography>
                      <Typography variant="body1" sx={{ color: "black" }}>
                        {selectedTestRun.bugsFound}
                      </Typography>
                    </Box>
                    <Box sx={{ mb: 2 }}>
                      <Typography variant="body2" sx={{ color: "#757575" }}>
                        DURATION
                      </Typography>
                      <Typography variant="body1" sx={{ color: "black" }}>
                        {selectedTestRun.duration}
                      </Typography>
                    </Box>
                  </Grid>
                  {/* Right Column */}
                  <Grid item xs={6}>
                    <Box sx={{ mb: 2 }}>
                      <Typography variant="body2" sx={{ color: "#757575" }}>
                        ENDED
                      </Typography>
                      <Typography variant="body1" sx={{ color: "black" }}>
                        {selectedTestRun.ended}
                      </Typography>
                    </Box>
                    <Box sx={{ mb: 2 }}>
                      <Typography variant="body2" sx={{ color: "#757575" }}>
                        ORACLE
                      </Typography>
                      <Typography variant="body1" sx={{ color: "black" }}>
                        {selectedTestRun.oracle}
                      </Typography>
                    </Box>
                    <Box sx={{ mb: 2 }}>
                      <Typography variant="body2" sx={{ color: "#757575" }}>
                        DBMS
                      </Typography>
                      <Typography variant="body1" sx={{ color: "black" }}>
                        {selectedTestRun.dbms}
                      </Typography>
                    </Box>
                  </Grid>
                </Grid>
              </Box>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button
            onClick={handleClose}
            variant="contained"
            sx={{
              backgroundColor: "#0F38B5",
              color: "white",
              height: 42,
              width: "100%",
            }}>
            Analyse
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default TestRunsTitle;

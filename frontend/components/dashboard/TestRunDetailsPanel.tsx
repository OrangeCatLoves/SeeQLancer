import React from "react";
import {
  Box,
  Typography,
  LinearProgress,
  Button,
  Grid,
} from "@mui/material";
import { TestRun } from "./TestRunCard";

interface TestRunDetailsPanelProps {
  testRun: TestRun;
}

const TestRunDetailsPanel: React.FC<TestRunDetailsPanelProps> = ({ testRun }) => {
  return (
    <Box
      sx={{
        width: 373,
        height: 534,
        p: 3,
        border: "1px solid #e0e0e0",
        borderRadius: 2,
        backgroundColor: "#fff",
        display: "flex",
        flexDirection: "column",
        flexGrow: 1,
        overflow: "auto",
      }}
    >
      {/* Test Run Details Header & ID */}
      <Box sx={{ flexGrow: 1 }}> 
      <Box
        sx={{
          height: 64,
          mb: 2,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        <Typography variant="h6" sx={{ color: "#000000" }}>
          Test Details
        </Typography>
        <Typography variant="h6" sx={{ color: "#777777" }}>
          {testRun.id}
        </Typography>
      </Box>

      {/* Passed Queries & Progress Bar */}
      <Box sx={{ mb: 2 }}>
        <Typography variant="body1" sx={{ color: "#757575" }}>
          PASSED QUERIES:
        </Typography>
        <Typography variant="body1" sx={{ mb: 1 }}>
          {testRun.passedQueries}
        </Typography>
        <Box sx={{ display: "flex", alignItems: "center" }}>
          <Box sx={{ width: "80%", mr: 1 }}>
            <LinearProgress variant="determinate" value={testRun.progress} />
          </Box>
          <Box sx={{ minWidth: 35 }}>
            <Typography variant="body2" color="text.secondary">
              {`${testRun.progress}%`}
            </Typography>
          </Box>
        </Box>
      </Box>

      {/* Two-column grid for additional details */}
      <Box sx={{ mb: 2 }}>
        <Grid container spacing={2}>
          <Grid item xs={6}>
            <Box sx={{ mb: 2 }}>
              <Typography variant="body2" sx={{ color: "#757575" }}>
                STARTED
              </Typography>
              <Typography variant="body1" sx={{ color: "black" }}>
                {testRun.started}
              </Typography>
            </Box>
            <Box sx={{ mb: 2 }}>
              <Typography variant="body2" sx={{ color: "#757575" }}>
                BUGS FOUND
              </Typography>
              <Typography variant="body1" sx={{ color: "black" }}>
                {testRun.bugsFound}
              </Typography>
            </Box>
            <Box sx={{ mb: 2 }}>
              <Typography variant="body2" sx={{ color: "#757575" }}>
                DURATION
              </Typography>
              <Typography variant="body1" sx={{ color: "black" }}>
                {testRun.duration}
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={6}>
            <Box sx={{ mb: 2 }}>
              <Typography variant="body2" sx={{ color: "#757575" }}>
                ENDED
              </Typography>
              <Typography variant="body1" sx={{ color: "black" }}>
                {testRun.ended}
              </Typography>
            </Box>
            <Box sx={{ mb: 2 }}>
              <Typography variant="body2" sx={{ color: "#757575" }}>
                ORACLE
              </Typography>
              <Typography variant="body1" sx={{ color: "black" }}>
                {testRun.oracle}
              </Typography>
            </Box>
            <Box sx={{ mb: 2 }}>
              <Typography variant="body2" sx={{ color: "#757575" }}>
                DBMS
              </Typography>
              <Typography variant="body1" sx={{ color: "black" }}>
                {testRun.dbms}
              </Typography>
            </Box>
          </Grid>
        </Grid>
        </Box>
      </Box>

      {/* Analyse Button */}
      <Button
        variant="contained"
        sx={{
          backgroundColor: "#0F38B5",
          color: "white",
          height: 42,
          width: "100%",
        }}
      >
        RUN TEST
      </Button>
    </Box>
  );
};

export default TestRunDetailsPanel;

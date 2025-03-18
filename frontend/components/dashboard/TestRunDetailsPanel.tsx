import React from "react";
import { Box, Typography, LinearProgress, Button, Grid } from "@mui/material";
import { TestRun } from "./TestRunCard";

interface TestRunDetailsPanelProps {
  testRun: TestRun;
}

const TestRunDetailsPanel: React.FC<TestRunDetailsPanelProps> = ({ testRun }) => {
  return (
    <Box
      sx={{
        width: "100%",
        height: "100%", // Fill the parent's allocated height
        p: 2,
        border: "1px solid #e0e0e0",
        borderRadius: 2,
        backgroundColor: "#fff",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
      }}
    >
      {/* Header Section (15% of height) */}
      <Box
        sx={{
          flex: "0 0 15%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        <Typography variant="h6" sx={{ color: "#000" }}>
          Test Details
        </Typography>
        <Typography variant="h6" sx={{ color: "#777" }}>
          {testRun.id || "N/A"}
        </Typography>
      </Box>

      {/* Passed Queries & Progress Section (20% of height) */}
      <Box sx={{ flex: "0 0 20%", mb: 1 }}>
        <Typography variant="body1" sx={{ color: "#757575" }}>
          PASSED QUERIES:
        </Typography>
        <Typography variant="body1" sx={{ mb: 1 }}>
          {testRun.passedQueries || "N/A"}
        </Typography>
        <Box sx={{ display: "flex", alignItems: "center" }}>
          <Box sx={{ width: "80%", mr: 1 }}>
            <LinearProgress variant="determinate" value={testRun.progress || 0} />
          </Box>
          <Box sx={{ minWidth: 35 }}>
            <Typography variant="body2" color="text.secondary">
              {`${testRun.progress || 0}%`}
            </Typography>
          </Box>
        </Box>
      </Box>

      {/* Additional Details Section (55% of height) */}
      <Box sx={{ flex: "1 1 55%", overflow: "auto", mb: 1 }}>
        <Grid container spacing={1}>
          <Grid item xs={6}>
            <Box sx={{ mb: 1 }}>
              <Typography variant="body2" sx={{ color: "#757575" }}>
                STARTED
              </Typography>
              <Typography variant="body1" sx={{ color: "black" }}>
                {testRun.started || "N/A"}
              </Typography>
            </Box>
            <Box sx={{ mb: 1 }}>
              <Typography variant="body2" sx={{ color: "#757575" }}>
                BUGS FOUND
              </Typography>
              <Typography variant="body1" sx={{ color: "black" }}>
                {testRun.bugsFound != null ? testRun.bugsFound : "N/A"}
              </Typography>
            </Box>
            <Box sx={{ mb: 1 }}>
              <Typography variant="body2" sx={{ color: "#757575" }}>
                DURATION
              </Typography>
              <Typography variant="body1" sx={{ color: "black" }}>
                {testRun.duration || "N/A"}
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={6}>
            <Box sx={{ mb: 1 }}>
              <Typography variant="body2" sx={{ color: "#757575" }}>
                ENDED
              </Typography>
              <Typography variant="body1" sx={{ color: "black" }}>
                {testRun.ended || "N/A"}
              </Typography>
            </Box>
            <Box sx={{ mb: 1 }}>
              <Typography variant="body2" sx={{ color: "#757575" }}>
                ORACLE
              </Typography>
              <Typography variant="body1" sx={{ color: "black" }}>
                {testRun.oracle || "N/A"}
              </Typography>
            </Box>
            <Box sx={{ mb: 1 }}>
              <Typography variant="body2" sx={{ color: "#757575" }}>
                DBMS
              </Typography>
              <Typography variant="body1" sx={{ color: "black" }}>
                {testRun.dbms || "N/A"}
              </Typography>
            </Box>
          </Grid>
        </Grid>
      </Box>

      {/* Run Test Button (10% of height) */}
      <Box sx={{ flex: "0 0 10%" }}>
        <Button
          variant="contained"
          sx={{
            backgroundColor: "#0F38B5",
            color: "white",
            width: "100%",
            height: "100%",
          }}
        >
          RUN TEST
        </Button>
      </Box>
    </Box>
  );
};

export default TestRunDetailsPanel;

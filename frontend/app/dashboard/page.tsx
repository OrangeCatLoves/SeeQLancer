"use client";
import { useState } from "react";
import { Container, Stack, Grid, Box } from "@mui/material";
import PageHeader from "@/components/header/PageHeader";
import MetricRow from "@/components/dashboard/MetricRow";
import TestRunsTitle from "@/components/dashboard/TestRunTitle";
import TestRunList from "@/components/dashboard/TestRunList";
import TestRunDetailsPanel from "@/components/dashboard/TestRunDetailsPanel";
import { TestRun } from "@/components/dashboard/TestRunCard"; // Import the type

export default function Dashboard() {
  const [selectedTestRun, setSelectedTestRun] = useState<TestRun | null>(null);

  return (
      <Container disableGutters>
        <PageHeader
          title="Dashboard"
          buttonName="Create Test"
          onButtonClick={() => {}}
        />
        <MetricRow />
        <TestRunsTitle />
        <Grid
          container
          spacing={3} // This ensures 24px spacing between columns
          sx={{
            height: "calc(100vh - 100px)", // Ensures full height
            display: "flex",
            flexWrap: "nowrap", // Prevents wrapping to the next row
          }}
        >
          {/* TestRunList with Fixed Width */}
          <Grid item sx={{ width: "803px", flexShrink: 0 }}>
            <TestRunList
              selectedTestRun={selectedTestRun}
              setSelectedTestRun={setSelectedTestRun}
            />
          </Grid>

          {/* TestRunDetailsPanel Takes Remaining Space */}
          <Grid
            item
            sx={{
              flexGrow: 1, // Allows it to expand and take the rest of the space
              display: "flex",
              flexDirection: "column",
              overflow: "auto",
            }}
          >
            {selectedTestRun && (
              <TestRunDetailsPanel testRun={selectedTestRun} />
            )}
          </Grid>
        </Grid>

      </Container>
  );
}
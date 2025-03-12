"use client";
import { useState } from "react";
import { Container, Stack, Grid, Box } from "@mui/material";
import PageHeader from "@/components/header/PageHeader";
import MetricRow from "@/components/dashboard/MetricRow";
import TestRunsTitle from "@/components/dashboard/TestRunTitle";
import TestRunList from "@/components/dashboard/TestRunList";
import TestRunDetailsPanel from "@/components/dashboard/TestRunDetailsPanel";
import { TestRun } from "@/components/dashboard/TestRunCard"; // Import the type
import CreateTestModal from "@/components/dashboard/CreateTestModal";

export default function Dashboard() {
  const [selectedTestRun, setSelectedTestRun] = useState<TestRun | null>(null);
  const [isCreateTestModalOpen, setIsCreateTestModalOpen] = useState(false);

  return (
    <Container disableGutters>
      <CreateTestModal
        isOpen={isCreateTestModalOpen}
        setIsOpen={setIsCreateTestModalOpen}
      />
      <PageHeader
        title="Dashboard"
        buttonName="Create Test"
        onButtonClick={() => setIsCreateTestModalOpen(true)}
      />
      <MetricRow />
      <TestRunsTitle />
      <Grid
        container
        spacing={3}
        sx={{
          height: "calc(100vh - 100px)",
          display: "flex",
          flexWrap: "nowrap",
        }}>
        <Grid item sx={{ width: "803px", flexShrink: 0, mr: 3 }}>
          <TestRunList
            selectedTestRun={selectedTestRun}
            setSelectedTestRun={setSelectedTestRun}
          />
        </Grid>
        <Grid
          item
          sx={{
            flexGrow: 1,
            display: "flex",
            flexDirection: "column",
            overflow: "auto",
          }}>
          {selectedTestRun && <TestRunDetailsPanel testRun={selectedTestRun} />}
        </Grid>
      </Grid>
    </Container>
  );
}

"use client";
import { Container, Stack } from "@mui/material";
import PageHeader from "@/components/header/PageHeader";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import TestRunTitle from "@/components/dashboard/TestRunTitle";
import { Stack } from "@mui/material";
import TestRunList from "@/components/dashboard/TestRunList";

export default function Dashboard() {
  return (
    <Stack>
      <PageHeader
        title="Dashboard"
        buttonName="Create Test"
        hasButton={true}
        onButtonClick={() => {}}
      />
      <DashboardHeader />
      <TestRunTitle />
      <Container sx={{ mt: 4 }}>
        <DashboardHeader />
        <TestRunList />
      </Container>
    </Stack>
  );
}

"use client";
import PageHeader from "@/components/header/PageHeader";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import TestRunTitle from "@/components/dashboard/TestRunTitle";
import { Stack } from "@mui/material";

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
    </Stack>
  );
}

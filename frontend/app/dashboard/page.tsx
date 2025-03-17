"use client";
import { useState } from "react";
import { Container, Grid, CircularProgress, Box} from "@mui/material";
import PageHeader from "@/components/header/PageHeader";
import MetricRow from "@/components/dashboard/MetricRow";
import TestRunsTitle from "@/components/dashboard/TestRunTitle";
import TestRunList from "@/components/dashboard/TestRunList";
import TestRunDetailsPanel from "@/components/dashboard/TestRunDetailsPanel";
import { TestRun } from "@/components/dashboard/TestRunCard"; 
import CreateTestModal from "@/components/dashboard/CreateTestModal";
import DeleteTestModal from "@/components/dashboard/DeleteTestModal";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { TestType } from "@/types";
import { API_URLS } from "@/constants";
import { useNotification } from "@/context/NotificationContext";
import { createApiRequest } from "@/services/apiService";

export default function Dashboard() {
  const [selectedTestRun, setSelectedTestRun] = useState<TestRun | null>(null);
  const [isCreateTestModalOpen, setIsCreateTestModalOpen] = useState(false);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const { showNotification } = useNotification();
  const queryClient = useQueryClient();

  const fetchTestRuns = () =>
    createApiRequest<TestRun[]>(API_URLS.tests.get, "GET", showNotification);

  const { data: testRunsData, isLoading: isLoadingTestRuns } = useQuery({
    queryKey: ["getAllTests"],
    queryFn: fetchTestRuns,
  });

  const deleteTestMutation = useMutation({
    mutationFn: (testId: String) =>
      createApiRequest(`${API_URLS.tests.delete}/${testId}`, "DELETE", showNotification),
    onSuccess: () => {
      showNotification("Test deleted successfully", "success");
      queryClient.invalidateQueries({ queryKey: ["getAllTests"] });
      setSelectedTestRun(null);
      setOpenDeleteModal(false);
    },
    onError: () => {
      showNotification("Failed to delete test", "error");
    },
  });


  return (
    // not sure if this VV will fix alignment issue btw dashboard and bug tracker
    <Container disableGutters sx={{ height: "100vh", display: "flex", flexDirection: "column"}}> 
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
      <Box sx={{ display: "flex", gap: "24px", width: "100%", height: "100%" }}>
        <Box sx={{ flexBasis: 803, overflow: "auto" }}>
          {isLoadingTestRuns ? (
            <CircularProgress />
          ) : (
            <TestRunList
              testRuns={testRunsData ?? []}
              selectedTestRun={selectedTestRun}
              setSelectedTestRun={setSelectedTestRun}
              onStop={(id) => {
                console.log("Stop test for:", id);
              }}
              onDelete={(id) => {
                setOpenDeleteModal(true);
              }}
            />
          )}
        </Box>
        <Box sx={{ flexBasis: 373, flexGrow: 1, overflow: "auto" }}>
          {selectedTestRun && (
            <TestRunDetailsPanel testRun={selectedTestRun} />
          )}
        </Box>
      </Box>
    </Container>
  );
}
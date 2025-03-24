"use client";
import { useState } from "react";
import { Container, Box, Typography, Stack, CircularProgress } from "@mui/material";
import PageHeader from "@/components/header/PageHeader";
import MetricRow from "@/components/dashboard/MetricRow";
import TestRunCard, { TestRun } from "@/components/dashboard/TestRunCard";
import CreateTestModal from "@/components/dashboard/CreateTestModal";
import TestRunDetails from "@/components/dashboard/TestRunDetails"; // Adjust the path if necessary
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { API_URLS } from "@/constants";
import { useNotification } from "@/context/NotificationContext";
import { createApiRequest } from "@/services/apiService";

const dummyTestRuns: TestRun[] = [
  {
    id: "#A1B2C3",
    testName: "TestName",
    startTime: new Date("Feb 9, 2025 16:40").getTime() / 1000,
    endTime: null,
    status: "In progress",
    numSuccessfulActions: 20,
    numUnsuccessfulActions: 80,
    numBugs: 5,
    oracle: "NoRec",
    dbms: "PSQL",
  },
  {
    id: "#D4E5F67",
    testName: "TestName",
    startTime: new Date("Mar 3, 2025 09:00").getTime() / 1000,
    endTime: new Date("Mar 3, 2025 09:45").getTime() / 1000,
    status: "Completed",
    numSuccessfulActions: 50,
    numUnsuccessfulActions: 50, // 50
    numBugs: 3,
    oracle: "NoRec",
    dbms: "MySQL",
  },
  {
    id: "#D4E5F6",
    testName: "TestName",
    startTime: new Date("Mar 3, 2025 09:00").getTime() / 1000,
    endTime: new Date("Mar 3, 2025 09:45").getTime() / 1000,
    status: "Completed",
    numSuccessfulActions: 50,
    numUnsuccessfulActions: 50,
    numBugs: 3,
    oracle: "NoRec",
    dbms: "MySQL",
  },
  {
    id: "#D4E5F7",
    testName: "TestName",
    startTime: new Date("Mar 3, 2025 09:00").getTime() / 1000,
    endTime: new Date("Mar 3, 2025 09:45").getTime() / 1000,
    status: "Completed",
    numSuccessfulActions: 50,
    numUnsuccessfulActions: 50,
    numBugs: 3,
    oracle: "NoRec",
    dbms: "MySQL",
  },
  {
    id: "#D4E5F8",
    testName: "TestName",
    startTime: new Date("Mar 3, 2025 09:00").getTime() / 1000,
    endTime: new Date("Mar 3, 2025 09:45").getTime() / 1000,
    status: "Completed",
    numSuccessfulActions: 50,
    numUnsuccessfulActions: 100 - 50, // 50
    numBugs: 3,
    oracle: "NoRec",
    dbms: "MySQL",
  },
];

export default function Dashboard() {
  const [selectedTestRun, setSelectedTestRun] = useState<TestRun | null>(null);

  const [isCreateTestModalOpen, setIsCreateTestModalOpen] = useState(false);
  const { showNotification } = useNotification();
  const queryClient = useQueryClient();
  const [test, setTest] = useState({
    testId: -1,
    testName: "",
    oracle: "NOREC",
    dbms: "DuckDB",
    timeout: -1,
    numTries: 100,
    randomSeed: -1,
    numThreads: 1,
  });

  const handleModalClose = () => {
    setIsCreateTestModalOpen(false);
    setTest({
      testId: -1,
      testName: "",
      oracle: "NOREC",
      dbms: "DuckDB",
      timeout: -1,
      numTries: 100,
      randomSeed: -1,
      numThreads: 1,
    });
  };

  const fetchTestRuns = () =>
    createApiRequest<TestRun[]>(API_URLS.tests.get, "GET", showNotification);

  const createTest = (newTest: Record<string, unknown>) =>
    createApiRequest(API_URLS.tests.create, "POST", showNotification, newTest);

  const createTestMutation = useMutation<
    unknown,
    unknown,
    Record<string, unknown>,
    unknown
  >({
    mutationFn: createTest,
    onSuccess: () => {
      handleModalClose();
      queryClient.invalidateQueries({ queryKey: ["getAllTests"] });
    },
  });

  const { data: testRunsData, isLoading: isLoadingTestRuns } = useQuery({
    queryKey: ["getAllTests"],
    queryFn: fetchTestRuns,
  });

  
  const stopTestMutation = useMutation({
    mutationFn: (testId: string) =>
      createApiRequest(
        `${API_URLS.tests.stop}/${testId}`, 
        "PUT", 
        showNotification
      ),
    onSuccess: () => {
      showNotification("Test stopped successfully", "success");
      queryClient.invalidateQueries({ queryKey: ["getAllTests"] });
    },
    onError: () => {
      showNotification("Failed to stop test", "error");
    },
  });
  

  const deleteTestMutation = useMutation({
    mutationFn: (testId: String) =>
      createApiRequest(
        `${API_URLS.tests.delete}/${testId}`,
        "DELETE",
        showNotification
      ),
    onSuccess: () => {
      showNotification("Test deleted successfully", "success");
      queryClient.invalidateQueries({ queryKey: ["getAllTests"] });
      setSelectedTestRun(null);
    },
    onError: () => {
      showNotification("Failed to delete test", "error");
    },
  });

  return (
    <Container
      sx={{ height: "100vh", display: "flex", flexDirection: "column" }}>
      <CreateTestModal
        isOpen={isCreateTestModalOpen}
        handleModalClose={handleModalClose}
        test={test}
        setTest={setTest}
        createTestMutation={createTestMutation}
      />
      <PageHeader
        title="Dashboard"
        buttonName="Create Test"
        onButtonClick={() => setIsCreateTestModalOpen(true)}
      />
      <MetricRow />
      <Typography variant="h4" gutterBottom marginTop={2}>
        Recent Test Runs
      </Typography>
      <Stack direction={"row"} flex={1} minHeight={0} gap={2}>
        <Box
          width={"65%"}
          sx={{
            scrollbarWidth: "none",
            "&::-webkit-scrollbar": { display: "none" },
          }} // hide the scrollbar for a cleaner look
          overflow={"scroll"}
          pr={1}>
          <Stack spacing={2} mb={2}>
            {/* Populate test run list if not empty */}
            {isLoadingTestRuns ? (
              <CircularProgress />
            ) :
            testRunsData && testRunsData.length > 0 ? (
              testRunsData.map((testRun) => (
              <div key={testRun.id} onClick={() => setSelectedTestRun(testRun)}>
                <TestRunCard
                  testRun={testRun}
                  selectedTestRun={selectedTestRun}
                  active={false}
                  onStop={(id) => {stopTestMutation.mutate(id);}}
                  onDelete={(id) => {deleteTestMutation.mutate(id);}}
                />
              </div>
            ))) : (
              // Populate test run list with dummy data if empty (For testing now remove once finished)
              dummyTestRuns.map((testRun) => (
                <div key={testRun.id} onClick={() => setSelectedTestRun(testRun)}>
                  <TestRunCard
                    testRun={testRun}
                    selectedTestRun={selectedTestRun}
                    active={false}
                    onStop={() => {}}
                    onDelete={() => {}}
                  />
                </div>
            )))}
          </Stack>
        </Box>
        {/* test details card - pass in the selected test run object to component */}
        <Box width={"35%"} 
          mb = {2} 
          boxShadow={1}
          borderRadius={"8px"}>
          {selectedTestRun && (
            <TestRunDetails testRun={selectedTestRun} />
          )}
        </Box>
      </Stack>
    </Container>
  );
}

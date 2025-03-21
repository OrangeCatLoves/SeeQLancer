"use client";
import { useState } from "react";
import { Container, Box, Typography, Stack, useTheme } from "@mui/material";
import PageHeader from "@/components/header/PageHeader";
import MetricRow from "@/components/dashboard/MetricRow";
import TestRunCard, { TestRun } from "@/components/dashboard/TestRunCard";
import CreateTestModal from "@/components/dashboard/CreateTestModal";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { API_URLS } from "@/constants";
import { useNotification } from "@/context/NotificationContext";
import { createApiRequest } from "@/services/apiService";

const dummyTestRuns: TestRun[] = [
  {
    id: "#A1B2C3",
    status: "In progress",
    dbms: "PSQL",
    bugsFound: 5,
    duration: "1h 54m",
    passedQueries: "20/100",
    progress: 20,
    started: "9 Feb 4.40pm",
    ended: "",
    oracle: "NoRec",
  },
  {
    id: "#D4E5F67",
    status: "Completed",
    dbms: "MySQL",
    bugsFound: 3,
    duration: "45m",
    passedQueries: "50/100",
    progress: 50,
    started: "3 Mar 9.00am",
    ended: "3 Mar 9.45am",
    oracle: "NoRec",
  },
  {
    id: "#D4E5F6",
    status: "Completed",
    dbms: "MySQL",
    bugsFound: 3,
    duration: "45m",
    passedQueries: "50/100",
    progress: 50,
    started: "3 Mar 9.00am",
    ended: "3 Mar 9.45am",
    oracle: "NoRec",
  },
  {
    id: "#D4E5F7",
    status: "Completed",
    dbms: "MySQL",
    bugsFound: 3,
    duration: "45m",
    passedQueries: "50/100",
    progress: 50,
    started: "3 Mar 9.00am",
    ended: "3 Mar 9.45am",
    oracle: "NoRec",
  },
  {
    id: "#D4E5F8",
    status: "Completed",
    dbms: "MySQL",
    bugsFound: 3,
    duration: "45m",
    passedQueries: "50/100",
    progress: 50,
    started: "3 Mar 9.00am",
    ended: "3 Mar 9.45am",
    oracle: "NoRec",
  },
];

export default function Dashboard() {
  const [selectedTestRun, setSelectedTestRun] = useState<TestRun | null>(null);

  const [isCreateTestModalOpen, setIsCreateTestModalOpen] = useState(false);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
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
      setOpenDeleteModal(false);
    },
    onError: () => {
      showNotification("Failed to delete test", "error");
    },
  });

  return (
    <Container
      sx={{ height: "100vh", display: "flex", flexDirection: "column" }}
    >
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
      <Typography variant="h4" gutterBottom>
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
          pr={1}
        >
          <Stack spacing={2} mb={2}>
            {dummyTestRuns.map((testRun) => (
              <div key={testRun.id} onClick={() => setSelectedTestRun(testRun)}>
                <TestRunCard
                  testRun={testRun}
                  selectedTestRun={selectedTestRun}
                  active={false}
                  onStop={() => {}}
                  onDelete={() => {}}
                />
              </div>
            ))}
          </Stack>
        </Box>
        {/* test details card - pass in the selected test run object to component */}
        <Box boxShadow={1} width={"35%"} borderRadius={"8px"} p={2} mb={2}>
          <Typography variant="h6">Test Details</Typography>
          <Typography>
            Selected Test Run: {selectedTestRun?.id ?? "No test selected"}
          </Typography>
        </Box>
      </Stack>
    </Container>
  );
}

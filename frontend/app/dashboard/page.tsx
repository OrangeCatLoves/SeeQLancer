"use client";
import { useEffect, useState } from "react";
import {
  Container,
  Box,
  Typography,
  Stack,
  CircularProgress,
} from "@mui/material";
import PageHeader from "@/components/header/PageHeader";
import MetricRow from "@/components/dashboard/MetricRow/MetricRow";
import TestRunCard from "@/components/dashboard/TestRunCard/TestRunCard";
import CreateTestModal from "@/components/dashboard/CreateTestModal";
import TestRunDetails from "@/components/dashboard/TestRunDetails/TestRunDetails";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { API_URLS } from "@/constants";
import { useNotification } from "@/context/NotificationContext";
import { createApiRequest } from "@/services/apiService";
import EmptyState from "@/components/common/EmptyState/EmptyState";
import { DatabaseType, BugType, DBMS, TestRun } from "@/types";

export const defaultDatabases: DatabaseType[] = [
  {
    databaseId: -1,
    title: "DuckDB (default embedded)",
    dbms: DBMS.duckdb,
    hostname: "",
    port: "",
  },
  {
    databaseId: -2,
    title: "SQLite (default embedded)",
    dbms: DBMS.sqlite3,
    hostname: "",
    port: "",
  },
];

export const defaultTest = {
  testId: -1,
  testName: "",
  oracle: "NOREC",
  database: defaultDatabases[0],
  timeout: -1,
  numTries: 100,
  randomSeed: -1,
  numThreads: 1,
};

export default function Dashboard() {
  const [isCreateTestModalOpen, setIsCreateTestModalOpen] = useState(false);
  const [selectedTestId, setSelectedTestId] = useState<number | null>(null);

  const { showNotification } = useNotification();
  const queryClient = useQueryClient();

  const [test, setTest] = useState(defaultTest);

  const fetchBugs = () =>
    createApiRequest<BugType[]>(API_URLS.bugs.get, "GET", showNotification);

  const { isPending: isPendingBugs, data: bugsData } = useQuery({
    queryKey: ["getAllBugsDashboard"],
    queryFn: fetchBugs,
  });

  const bugs = bugsData ?? [];

  const handleModalClose = () => {
    setIsCreateTestModalOpen(false);
    setTest(defaultTest);
  };

  const fetchTestRuns = async () => {
    const testRuns = await createApiRequest<TestRun[]>(
      API_URLS.tests.get,
      "GET",
      showNotification
    );
    const sortedTestRunsData = [...(testRuns ?? [])].sort(
      (a, b) => b.startTime - a.startTime
    );
    if (
      sortedTestRunsData &&
      sortedTestRunsData.length > 0 &&
      !selectedTestId
    ) {
      setSelectedTestId(sortedTestRunsData[0].testId); // select the first available test if no test was already selected
    }
    return sortedTestRunsData;
  };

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
    refetchInterval: 5000,
  });

  const stopTestMutation = useMutation({
    mutationFn: (testId: number) =>
      createApiRequest(
        `${API_URLS.tests.stop}/${testId}`,
        "POST",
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
    mutationFn: (testId: number) =>
      createApiRequest(
        `${API_URLS.tests.delete}/${testId}`,
        "DELETE",
        showNotification
      ),
    onSuccess: () => {
      showNotification("Test deleted successfully", "success");
      queryClient.invalidateQueries({ queryKey: ["getAllTests"] });
    },
    onError: () => {
      showNotification("Failed to delete test", "error");
    },
  });

  useEffect(() => {
    const selectedExists = testRunsData?.some(
      (run) => run.testId === selectedTestId
    );
    if (!selectedExists) {
      setSelectedTestId(testRunsData?.[0]?.testId ?? null);
    }
  }, [testRunsData, selectedTestId]);

  const selectedTestRun =
    testRunsData?.find((run) => run.testId === selectedTestId) ?? null;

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
      <MetricRow bugsData={bugs} />
      <Typography variant="h4" gutterBottom marginTop={2}>
        Recent Test Runs
      </Typography>
      <Stack direction={"row"} flex={1} minHeight={0} gap={2}>
        <Box
          width={selectedTestRun ? "65%" : "100%"}
          sx={{
            scrollbarWidth: "none",
            "&::-webkit-scrollbar": { display: "none" },
          }} // hide the scrollbar for a cleaner look
          overflow={"scroll"}
          pr={1}
        >
          {isLoadingTestRuns ? (
            // display loading indicator
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                flex: 1,
                height: "100%",
              }}
            >
              <CircularProgress />
            </Box>
          ) : testRunsData && testRunsData.length > 0 ? (
            <Stack spacing={2} mb={2}>
              {testRunsData.map((testRun) => (
                <div
                  key={testRun.testId}
                  onClick={() => setSelectedTestId(testRun.testId)}
                >
                  <TestRunCard
                    testRun={testRun}
                    selectedTestRun={
                      testRun.testId === selectedTestId ? testRun : null
                    }
                    active={false}
                    onStop={(id) => {
                      stopTestMutation.mutate(id);
                    }}
                    onDelete={(id) => {
                      deleteTestMutation.mutate(id);
                    }}
                  />
                </div>
              ))}
            </Stack>
          ) : (
            <Box display={"flex"} height={"100%"}>
              <EmptyState
                imagePath={"no_data.svg"}
                title={"No tests found"}
                body={"Start by creating a new test"}
              />
            </Box>
          )}
        </Box>
        {/* test details card - pass in the selected test run object to component */}
        {selectedTestRun && (
          <Box width={"35%"} mb={2} boxShadow={1} borderRadius={"8px"}>
            <TestRunDetails
              testRun={selectedTestRun}
              stopTestMutation={stopTestMutation}
            />
          </Box>
        )}
      </Stack>
    </Container>
  );
}

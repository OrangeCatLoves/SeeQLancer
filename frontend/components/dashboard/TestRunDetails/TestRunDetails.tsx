import React from "react";
import { Box, Typography, LinearProgress, Button, Stack } from "@mui/material";
import theme from "@/theme";
import { createApiRequest } from "@/services/apiService";
import { API_URLS } from "@/constants";
import { useNotification } from "@/context/NotificationContext";
import {
  useMutation,
  UseMutationResult,
  useQueryClient,
} from "@tanstack/react-query";
import { TEST_STATUS, TestRun } from "@/types";
import { parseUnixTimestamp } from "@/utilities/utilities";

interface TestRunDetailsProps {
  testRun: TestRun;
  stopTestMutation: UseMutationResult<unknown, Error, number, unknown>;
}

function getTestRunProgress(
  numSuccessfulActions: number,
  numUnsuccessfulActions: number
): number {
  const totalActions = numSuccessfulActions + numUnsuccessfulActions;
  if (totalActions === 0) return 0;
  const progress = (numSuccessfulActions / totalActions) * 100;
  return Math.round(progress);
}

const TestRunDetails: React.FC<TestRunDetailsProps> = ({
  testRun,
  stopTestMutation,
}) => {
  const { showNotification } = useNotification();
  const queryClient = useQueryClient();

  // For starting a test
  const startTestMutation = useMutation({
    mutationFn: (testId: number) =>
      createApiRequest(
        `${API_URLS.tests.start}/${testId}`,
        "POST",
        showNotification
      ),
    onSuccess: () => {
      showNotification("Test started successfully", "success");
      queryClient.invalidateQueries({ queryKey: ["getAllTests"] });
    },
    onError: () => {
      showNotification("Failed to start test", "error");
    },
  });

  return (
    <Box
      p={2}
      width={"100%"}
      height={"100%"}
      display={"flex"}
      flexDirection={"column"}
      sx={{
        scrollbarWidth: "none",
        "&::-webkit-scrollbar": { display: "none" },
      }} // hide the scrollbar for a cleaner look
      overflow={"scroll"}
    >
      <Box>
        {/* Test Run details header & id */}
        <Box>
          <Typography variant="h6">Test Details</Typography>
          <Typography variant="h6" color={theme.palette.text.secondary}>
            {testRun?.testName ?? `Test #${testRun.testId}`}
          </Typography>
        </Box>
        {/* Passed queries part */}
        <Box mt={2}>
          <Box>
            <Typography variant="button" color={theme.palette.text.secondary}>
              PASSED QUERIES
            </Typography>
            <Typography variant="body1">
              {`${testRun.numSuccessfulActions}/${testRun.numUnsuccessfulActions + testRun.numSuccessfulActions}` ||
                "N/A"}
            </Typography>
          </Box>
          <Box sx={{ display: "flex", alignItems: "center" }}>
            <Box sx={{ width: "95%", mr: 1 }}>
              <LinearProgress
                variant="determinate"
                value={getTestRunProgress(
                  testRun.numSuccessfulActions,
                  testRun.numUnsuccessfulActions
                )}
              />
            </Box>
            <Box>
              <Typography variant="body2">
                {`${getTestRunProgress(testRun.numSuccessfulActions, testRun.numUnsuccessfulActions)}%`}
              </Typography>
            </Box>
          </Box>
        </Box>
        {/* details part (3 rows)*/}
        <Stack direction={"row"} spacing={6} mt={2}>
          <Stack minWidth={90} maxWidth={90}>
            <Typography variant="button" color={theme.palette.text.secondary}>
              STARTED
            </Typography>
            <Typography
              sx={{
                whiteSpace: "nowrap",
                overflow: "visible",
                textOverflow: "clip",
              }}
            >
              {parseUnixTimestamp(testRun.startTime)}
            </Typography>
          </Stack>
          <Stack>
            <Typography variant="button" color={theme.palette.text.secondary}>
              ENDED
            </Typography>
            <Typography
              sx={{
                whiteSpace: "nowrap",
                overflow: "visible",
                textOverflow: "clip",
              }}
            >
              {parseUnixTimestamp(testRun.endTime)}
            </Typography>
          </Stack>
        </Stack>
        <Stack direction={"row"} spacing={6} mt={1}>
          <Stack minWidth={90} maxWidth={90}>
            <Typography variant="button" color={theme.palette.text.secondary}>
              NUM TRIES
            </Typography>
            <Typography>{testRun.numTries}</Typography>
          </Stack>
          <Stack>
            <Typography variant="button" color={theme.palette.text.secondary}>
              ORACLE
            </Typography>
            <Typography>{testRun.oracle}</Typography>
          </Stack>
        </Stack>
        <Stack direction={"row"} spacing={6} mt={1}>
          <Stack minWidth={90} maxWidth={90}>
            <Typography variant="button" color={theme.palette.text.secondary}>
              THREADS
            </Typography>
            <Typography>{testRun.numThreads}</Typography>
          </Stack>
          <Stack>
            <Typography variant="button" color={theme.palette.text.secondary}>
              TIMEOUT
            </Typography>
            <Typography>
              {testRun.timeoutSeconds === -1
                ? "Unlimited"
                : `${testRun.timeoutSeconds / 60}m`}
            </Typography>
          </Stack>
        </Stack>
      </Box>
      <Box mt={"auto"}>
        {testRun.status === TEST_STATUS.IN_PROGRESS ? (
          <Button
            variant="contained"
            fullWidth
            onClick={() => stopTestMutation.mutate(testRun.testId)}
            sx={{ bgcolor: theme.palette.error.main }}
          >
            Stop test
          </Button>
        ) : (
          <Button
            variant="contained"
            fullWidth
            onClick={() => startTestMutation.mutate(testRun.testId)}
          >
            Run test
          </Button>
        )}
      </Box>
    </Box>
  );
};

export default TestRunDetails;

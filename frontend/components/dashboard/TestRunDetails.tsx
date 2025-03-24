import React from "react";
import { Box, Typography, LinearProgress, Button, Grid, Stack } from "@mui/material";
import { calculateDuration, TestRun } from "./TestRunCard";
import theme from "@/theme";
import { createApiRequest } from "@/services/apiService";
import { API_URLS } from "@/constants";
import { useNotification } from "@/context/NotificationContext";
import { useMutation } from "@tanstack/react-query";

interface TestRunDetailsProps {
	testRun: TestRun;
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



function parseUnixTimestamp(timestamp: number | null): string {
    if (timestamp === null) return "N/A";
    
    const date = new Date(timestamp * 1000);
    const day = date.getDate();
    const month = date.toLocaleString("en-US", { month: "short" });
    
    let hours = date.getHours();
    const minutes = date.getMinutes();
    const period = hours >= 12 ? "pm" : "am";
    hours = hours % 12 || 12;
    
    const formattedTime = `${hours}.${minutes < 10 ? "0" : ""}${minutes}${period}`;
    return `${day} ${month} ${formattedTime}`;
}

const TestRunDetails: React.FC<TestRunDetailsProps> = ({ testRun }) => {
    const { showNotification } = useNotification();

 
  // For starting a test
  const startTestMutation = useMutation({
    mutationFn: (testId: String) => 
        createApiRequest(
          `${API_URLS.tests.start}/${testRun.id}`,
          "PUT",
          showNotification
        ),
    onSuccess: () => {
      showNotification("Test started successfully", "success");
    },
    onError: () => {
      showNotification("Failed to start test", "error");
    },
  });

	return (
        <Box
            p = {2}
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
                        {testRun?.id ?? "No test selected"}
                    </Typography>
                </Box>
                {/* Passed queries part */}
                <Box mt={2}>
                    <Box>
                        <Typography variant="button" color={theme.palette.text.secondary}>
                            PASSED QUERIES
                        </Typography>
                        <Typography variant="body1">
                            {`${testRun.numSuccessfulActions}/${testRun.numUnsuccessfulActions + testRun.numSuccessfulActions}` || "N/A"}
                        </Typography>
                    </Box>
                    <Box sx={{ display: "flex", alignItems: "center" }}>
                        <Box sx={{ width: "95%", mr: 1 }}>
                            <LinearProgress variant="determinate" value={getTestRunProgress(testRun.numSuccessfulActions, testRun.numUnsuccessfulActions)} />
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
                        <Typography sx={{ whiteSpace: "nowrap", overflow: "visible", textOverflow: "clip" }}>
                            {parseUnixTimestamp(testRun.startTime)}
                        </Typography>
                    </Stack>
                    <Stack>
                        <Typography variant="button" color={theme.palette.text.secondary}>
                            ENDED
                        </Typography>
                        <Typography sx={{ whiteSpace: "nowrap", overflow: "visible", textOverflow: "clip" }}>
                            {parseUnixTimestamp(testRun.endTime)}
                        </Typography>
                    </Stack>
                </Stack>
                <Stack direction={"row"} spacing={6} mt={1}>
                    <Stack minWidth={90} maxWidth={90}>
                        <Typography variant="button" color={theme.palette.text.secondary}>
                            BUGS FOUND
                        </Typography>
                        <Typography>
                            {testRun.numBugs}
                        </Typography>
                    </Stack>
                    <Stack>
                        <Typography variant="button" color={theme.palette.text.secondary}>
                            ORACLE
                        </Typography>
                        <Typography>
                            {testRun.oracle}
                        </Typography>
                    </Stack>
                </Stack>
                <Stack direction={"row"} spacing={6} mt={1}>
                    <Stack minWidth={90} maxWidth={90}>
                        <Typography variant="button" color={theme.palette.text.secondary}>
                            DURATION
                        </Typography>
                        <Typography>
                            {calculateDuration(testRun.startTime, testRun.endTime)}
                        </Typography>
                    </Stack>
                    <Stack>
                        <Typography variant="button" color={theme.palette.text.secondary}>
                            DBMS
                        </Typography>
                        <Typography>
                            {testRun.dbms}
                        </Typography>
                    </Stack>
                </Stack>
            </Box>
            <Box mt={"auto"}>
                <Button 
                    variant="contained" 
                    fullWidth
                    onClick={() => startTestMutation.mutate(testRun.id)}
                    >
                    RUN TEST
                </Button>
            </Box>
        </Box>
    );
}

export default TestRunDetails;
import React, { useState } from "react";
import {
  Typography,
  Chip,
  Box,
  IconButton,
  MenuItem,
  CircularProgress,
  Stack,
  useTheme,
} from "@mui/material";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import CancelIcon from "@mui/icons-material/Cancel";
import DeleteIcon from "@mui/icons-material/Delete";
import VisibilityIcon from "@mui/icons-material/Visibility";
import CustomMenu from "../../common/CustomMenu/CustomMenu";
import { TEST_STATUS, TestRun } from "@/types";
import { calculateDuration } from "@/utilities/utilities";
import NextLink from "next/link";

export interface TestRunCardProps {
  testRun: TestRun;
  selectedTestRun: TestRun | null;
  active: boolean;
  onStop: (testId: number) => void;
  onDelete: (testId: number) => void;
}

const TestRunCard: React.FC<TestRunCardProps> = ({
  testRun,
  selectedTestRun,
  onStop,
  onDelete,
}) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const theme = useTheme();

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    event.stopPropagation();
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleStopTest = () => {
    onStop(testRun.testId);
    handleMenuClose();
  };

  const handleDeleteTest = () => {
    onDelete(testRun.testId);
    handleMenuClose();
  };

  const getProgressIndicator = (status: TEST_STATUS) => {
    switch (status) {
      case TEST_STATUS.IN_PROGRESS:
        return <CircularProgress size={14} />;
      case TEST_STATUS.COMPLETED:
        return (
          <Box
            sx={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              bgcolor: theme.palette.success.main,
            }}
          />
        );
      case TEST_STATUS.FAILED:
        return (
          <Box
            sx={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              bgcolor: theme.palette.error.main,
            }}
          />
        );
    }
  };
  return (
    <>
      <CustomMenu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
      >
        {testRun.status === TEST_STATUS.IN_PROGRESS && (
          <MenuItem onClick={handleStopTest} disableRipple>
            <CancelIcon />
            Stop test
          </MenuItem>
        )}
        <MenuItem onClick={handleDeleteTest} disableRipple>
          <DeleteIcon />
          Delete test
        </MenuItem>
        <MenuItem
          component={NextLink}
          href={{
            pathname: "/bug_tracker",
            query: { testId: testRun.testId },
          }}
          disableRipple
          sx={{
            textDecoration: "none",
            color: "inherit",
          }}
        >
          <VisibilityIcon />
          View bugs
        </MenuItem>
      </CustomMenu>
      <Box
        boxShadow={selectedTestRun?.testId === testRun.testId ? 0 : 1}
        borderRadius={"8px"}
        width={"100%"}
        p={2}
        sx={{
          cursor: "pointer",
          border: 2,
          borderColor:
            selectedTestRun?.testId === testRun.testId
              ? theme.palette.primary.main
              : "transparent",
        }}
      >
        {/* top row */}
        <Stack direction={"row"} justifyContent={"space-between"}>
          <Stack direction={"row"} spacing={1} alignItems={"center"}>
            {getProgressIndicator(testRun.status)}
            <Typography variant="h6">
              {testRun.testName ?? `Test #${testRun.testId}`}
            </Typography>
            <Chip
              label={
                testRun.status === TEST_STATUS.IN_PROGRESS
                  ? "In progress"
                  : testRun.status === TEST_STATUS.COMPLETED
                    ? "Completed"
                    : "Failed"
              }
              size="small"
            />
          </Stack>
          <IconButton aria-label="more" onClick={handleMenuOpen}>
            <MoreVertIcon />
          </IconButton>
        </Stack>
        {/* bottom row */}
        <Stack direction={"row"} spacing={4} mt={2}>
          <Stack>
            <Typography variant="button" color={theme.palette.text.secondary}>
              Test ID
            </Typography>
            <Typography>{testRun.testId}</Typography>
          </Stack>
          <Stack>
            <Typography variant="button" color={theme.palette.text.secondary}>
              DBMS
            </Typography>
            <Typography>{testRun.database.dbms}</Typography>
          </Stack>
          <Stack>
            <Typography variant="button" color={theme.palette.text.secondary}>
              Bugs Found
            </Typography>
            <Typography>{testRun.numBugs}</Typography>
          </Stack>
          <Stack>
            <Typography variant="button" color={theme.palette.text.secondary}>
              Duration
            </Typography>
            <Typography>
              {calculateDuration(testRun.startTime, testRun.endTime)}
            </Typography>
          </Stack>
          <Stack>
            <Typography variant="button" color={theme.palette.text.secondary}>
              DB Config
            </Typography>
            <Typography>{testRun.database.title}</Typography>
          </Stack>
          <Stack>
            <Typography variant="button" color={theme.palette.text.secondary}>
              Seed
            </Typography>
            <Typography>{testRun.randomSeed}</Typography>
          </Stack>
        </Stack>
      </Box>
    </>
  );
};

export default TestRunCard;

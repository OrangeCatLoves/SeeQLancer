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
import CustomMenu from "../common/CustomMenu";

export type TestRun = {
  id: string;
  status: "In progress" | "Completed" | "Failed";
  dbms: string;
  bugsFound: number;
  duration: string;
  passedQueries: string;
  progress: number;
  started: string;
  ended: string;
  oracle: string;
};

export interface TestRunCardProps {
  testRun: TestRun;
  selectedTestRun: TestRun | null;
  active: boolean;
  onStop: (testId: string) => void;
  onDelete: (testId: string) => void;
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
    onStop(testRun.id);
    handleMenuClose();
  };

  const handleDeleteTest = () => {
    onDelete(testRun.id);
    handleMenuClose();
  };

  const getProgressIndicator = (status: string) => {
    switch (status) {
      case "In progress":
        return <CircularProgress size={14} />;
      case "Completed":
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
      case "Failed":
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
        <MenuItem onClick={handleStopTest} disableRipple>
          <CancelIcon />
          Stop test
        </MenuItem>
        <MenuItem onClick={handleDeleteTest} disableRipple>
          <DeleteIcon />
          Delete test
        </MenuItem>
      </CustomMenu>
      <Box
        boxShadow={selectedTestRun?.id === testRun.id ? 0 : 1}
        borderRadius={"8px"}
        width={"100%"}
        p={2}
        sx={{
          cursor: "pointer",
          border: 2,
          borderColor:
            selectedTestRun?.id === testRun.id
              ? theme.palette.primary.main
              : "transparent",
        }}
      >
        {/* top row */}
        <Stack direction={"row"} justifyContent={"space-between"}>
          <Stack direction={"row"} spacing={1} alignItems={"center"}>
            {getProgressIndicator(testRun.status)}
            <Typography variant="h6">{testRun.id}</Typography>
            <Chip label={testRun.status} size="small" />
          </Stack>
          <IconButton aria-label="more" onClick={handleMenuOpen}>
            <MoreVertIcon />
          </IconButton>
        </Stack>
        {/* bottom row */}
        <Stack direction={"row"} spacing={4} mt={2}>
          <Stack>
            <Typography variant="button" color={theme.palette.text.secondary}>
              DBMS
            </Typography>
            <Typography>{testRun.dbms}</Typography>
          </Stack>
          <Stack>
            <Typography variant="button" color={theme.palette.text.secondary}>
              Bugs Found
            </Typography>
            <Typography>{testRun.bugsFound}</Typography>
          </Stack>
          <Stack>
            <Typography variant="button" color={theme.palette.text.secondary}>
              Duration
            </Typography>
            <Typography>{testRun.duration}</Typography>
          </Stack>
        </Stack>
      </Box>
    </>
  );
};

export default TestRunCard;

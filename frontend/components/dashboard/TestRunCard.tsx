import React, { useState } from "react";
import {
  Card,
  Typography,
  Chip,
  Box,
  IconButton,
  Menu,
  MenuItem,
  CircularProgress,
} from "@mui/material";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import CancelIcon from "@mui/icons-material/Cancel";
import DeleteIcon from "@mui/icons-material/Delete";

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
  active: boolean;
  onClick: () => void;
  onStop: (testId: string) => void; 
  onDelete: (testId: string) => void;
}

const TestRunCard: React.FC<TestRunCardProps> = ({
  testRun,
  active,
  onClick,
  onStop,
  onDelete,
}) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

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

  // Progress Icon
  let statusLeftIcon = null;
  if (testRun.status === "In progress") {
    statusLeftIcon = <CircularProgress size={14} sx={{ color: "#002BB3" }} />;
  } else if (testRun.status === "Completed") {
    statusLeftIcon = (
      <Box
        sx={{
          width: 12,
          height: 12,
          borderRadius: "50%",
          backgroundColor: "#32AC6F",
        }}
      />
    );
  } else if (testRun.status === "Failed") {
    statusLeftIcon = (
      <Box
        sx={{
          width: 12,
          height: 12,
          borderRadius: "50%",
          backgroundColor: "#D32F2F",
        }}
      />
    );
  }

  return (
    <Card
  variant={active ? "outlined" : "elevation"}
  sx={{
    width: "100%",                // Fill the parent's width
    aspectRatio: "803 / 150",      // Maintain the same width:height ratio
    mb: 2,
    cursor: "pointer",
    border: active ? "2px solid blue" : undefined,
  }}
  onClick={onClick}
>
  <Box
    sx={{
      p: 2,
      height: "100%",             // Use the full computed height
      display: "flex",
      flexDirection: "column",
    }}
  >
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center" }}>
        {statusLeftIcon && <Box sx={{ mr: 1 }}>{statusLeftIcon}</Box>}
        <Typography variant="h6">{testRun.id}</Typography>
        <Chip
          label={testRun.status}
          size="small"
          sx={{
            ml: 1,
            backgroundColor: "#E0E0E0",
            color: "black",
          }}
        />
      </Box>
      <IconButton onClick={handleMenuOpen}>
        <MoreVertIcon />
      </IconButton>
    </Box>
    
    <Box sx={{ mt: "24px" }}>
      {/* Data row */}
      <Box sx={{ display: "flex", gap: "36px", alignItems: "flex-start" }}>
        <Box>
          <Typography variant="body2" sx={{ color: "#747474" }}>
            DBMS
          </Typography>
          <Typography variant="body1">{testRun.dbms}</Typography>
        </Box>
        <Box>
          <Typography variant="body2" sx={{ color: "#747474" }}>
            BUGS FOUND
          </Typography>
          <Typography variant="body1">{testRun.bugsFound}</Typography>
        </Box>
        <Box>
          <Typography variant="body2" sx={{ color: "#747474" }}>
            DURATION
          </Typography>
          <Typography variant="body1">{testRun.duration}</Typography>
        </Box>
      </Box>
    </Box>
  </Box>

  <Menu
    anchorEl={anchorEl}
    open={Boolean(anchorEl)}
    onClose={handleMenuClose}
    onClick={(e) => e.stopPropagation()}
  >
    <MenuItem onClick={handleStopTest}>
      <CancelIcon fontSize="small" sx={{ mr: 1 }} />
      Stop test
    </MenuItem>
    <MenuItem onClick={handleDeleteTest}>
      <DeleteIcon fontSize="small" sx={{ mr: 1 }} />
      Delete test
    </MenuItem>
  </Menu>
</Card>

  );
};

export default TestRunCard;

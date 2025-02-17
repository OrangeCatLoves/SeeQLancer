import React, { useState } from "react";
import {
  Card,
  CardHeader,
  CardActionArea,
  CardContent,
  Typography,
  Chip,
  Box,
  IconButton,
  Menu,
  MenuItem,
} from "@mui/material";
import MoreVertIcon from "@mui/icons-material/MoreVert";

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
}

const TestRunCard: React.FC<TestRunCardProps> = ({
  testRun,
  active,
  onClick,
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
    console.log(`Stop test clicked for ${testRun.id}`);
    handleMenuClose();
  };

  const handleDeleteTest = () => {
    console.log(`Delete test clicked for ${testRun.id}`);
    handleMenuClose();
  };

  let chipColor: "default" | "warning" | "success" | "error" = "default";
  if (testRun.status === "In progress") {
    chipColor = "warning";
  } else if (testRun.status === "Completed") {
    chipColor = "success";
  } else if (testRun.status === "Failed") {
    chipColor = "error";
  }

  return (
    <Card
      variant={active ? "outlined" : "elevation"}
      sx={{
        width: 1000,
        height: 120,
        mb: 2,
        cursor: "pointer",
        border: active ? "2px solid blue" : undefined,
      }}
      onClick={onClick}>
      <CardHeader
        sx={{ pb: 0 }}
        action={
          <IconButton onClick={handleMenuOpen}>
            <MoreVertIcon />
          </IconButton>
        }
        title={
          <Box sx={{ display: "flex", alignItems: "center" }}>
            <Typography variant="h6">{testRun.id}</Typography>
            <Chip
              label={testRun.status}
              size="small"
              color={chipColor}
              sx={{ ml: 1 }}
            />
          </Box>
        }
      />
      <CardActionArea>
        <CardContent>
          <Box
            sx={{
              display: "flex",
              gap: "36px",
              alignItems: "flex-start",
            }}>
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
        </CardContent>
      </CardActionArea>
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
        onClick={(e) => e.stopPropagation()}>
        <MenuItem onClick={handleStopTest}>Stop test</MenuItem>
        <MenuItem onClick={handleDeleteTest}>Delete test</MenuItem>
      </Menu>
    </Card>
  );
};

export default TestRunCard;

// frontend/components/dashboard/MetricRow.tsx
import React from "react";
import { Box, Typography, Paper, SvgIcon, LinearProgress } from "@mui/material";

function BulletPoint({ color = "black" }) {
  return (
    <SvgIcon viewBox="0 0 24 24" sx={{ width: 12, height: 12, marginRight: 1 }}>
      <circle cx="12" cy="12" r="8" fill={color} />
    </SvgIcon>
  );
}

const MetricRow: React.FC = () => {
  const unresolvedBugs = 12;
  const totalBugs = 20;
  const unresolvedPercentage = (unresolvedBugs / totalBugs) * 100;
  return (
    <Box
      sx={{
        display: "flex",
        gap: 0,
        justifyContent: "flex-start",
        mb: 5,
      }}>
      {/* New Bugs Metric */}
      <Paper
        sx={{
          width: 288,
          height: 101,
          p: 2,
          textAlign: "left",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
        elevation={3}>
        <Typography variant="subtitle1" sx={{ mb: 1 }}>
          New Bugs
        </Typography>
        <Typography variant="h6">10</Typography>
      </Paper>
      {/* Unresolved Bugs Metric */}
      <Paper
        sx={{
          width: 288,
          height: 101,
          p: 2,
          textAlign: "left",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
        elevation={3}>
        <Typography variant="subtitle1" sx={{ mb: 1 }}>
          Unresolved Bugs
        </Typography>
        <Typography variant="h6">
          {unresolvedBugs}/{totalBugs}
        </Typography>
        <LinearProgress
          variant="determinate"
          value={unresolvedPercentage}
          sx={{
            "& .MuiLinearProgress-bar": { backgroundColor: "blue" },
          }}
        />
      </Paper>
      {/* Top Issues Metric */}
      <Paper
        sx={{
          width: 288,
          height: 101,
          p: 2,
          textAlign: "left",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
        elevation={3}>
        <Typography variant="subtitle1" sx={{ mb: 1 }}>
          Top Issues
        </Typography>
        <Typography variant="body2">
          <BulletPoint color="red" />
          NULL Mismatch: 60%
        </Typography>
        <Typography variant="body2">
          <BulletPoint color="orange" />
          Logic Inconsistency: 25%
        </Typography>
        <Typography variant="body2">
          <BulletPoint color="purple" />
          Indexing Bug: 15%
        </Typography>
      </Paper>
    </Box>
  );
};

export default MetricRow;

// frontend/components/dashboard/MetricRow.tsx
import React from "react";
import { Box, Typography, Paper } from "@mui/material";

const MetricRow: React.FC = () => {
  return (
    <Box
      sx={{
        display: "flex",
        gap: 0,
        justifyContent: "flex-start",
        mb: 5,
      }}
    >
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
        elevation={3}
      >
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
        elevation={3}
      >
        <Typography variant="subtitle1" sx={{ mb: 1 }}>
          Unresolved Bugs
        </Typography>
        <Typography variant="h6">12/20</Typography>
        <Typography variant="body2">50%</Typography>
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
        elevation={3}
      >
        <Typography variant="subtitle1" sx={{ mb: 1 }}>
          Top Issues
        </Typography>
        <Typography variant="body2">NULL Mismatch: 60%</Typography>
        <Typography variant="body2">Logic Inconsistency: 25%</Typography>
        <Typography variant="body2">Indexing Bug: 15%</Typography>
      </Paper>
    </Box>
  );
};

export default MetricRow;

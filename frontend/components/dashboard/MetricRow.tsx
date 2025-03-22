import React from "react";
import { Box, Typography, Paper, SvgIcon, LinearProgress, Stack } from "@mui/material";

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

  const cardWidthPercent = (300 / 1208) * 100;
  const rowHeight = "calc(100vh * 158 / 982)";

  return (
    <Box
      sx={{
        display: "flex",
        gap: "24px",
        justifyContent: "flex-start",
        mb: 5,
        height: rowHeight,

      }}>
      {/* New Bugs Metric */}
      <Paper
        sx={{
          flex: `0 0 ${cardWidthPercent}%`,
          height: "100%",
          p: 2,
          textAlign: "left",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
        elevation={3}>
        <Typography variant="button" sx={{ mb: 1, color: "grey"}}>
          NEW BUGS
        </Typography>
        <Typography variant="h6" sx={{ fontWeight: "bold" }}>10</Typography>
      </Paper>
      {/* Unresolved Bugs Metric */}
      <Paper
        sx={{
          flex: `0 0 ${cardWidthPercent}%`,
          height: "100%",
          p: 2,
          textAlign: "left",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
        elevation={3}>
        <Typography variant="button" sx={{ mb: 1, color: "grey"}}>
          UNRESOLVED BUGS
        </Typography>
        <Typography variant="h6" sx={{ mb: 1, fontWeight: "bold" }}>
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
          flex: `0 0 ${cardWidthPercent}%`,
          height: "100%",
          p: 2,
          textAlign: "left",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
        elevation={3}>
        <Typography variant="button" sx={{ mb: 1, color: "grey" }}>
          TOP ISSUES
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

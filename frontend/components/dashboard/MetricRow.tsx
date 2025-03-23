import React from "react";
import { Box, Typography, Paper, LinearProgress, Stack } from "@mui/material";
import { BugType, LabelType } from "@/types";
import { useQueryClient } from "@tanstack/react-query";

function BulletPoint({ color = "black" }) {
  return (
    <Box
      sx={{
        width: 10,
        height: 10,
        borderRadius: "50%",
        bgcolor: color,
      }}
    />
  );
}

interface IssueCount {
  count: number;
  label: LabelType;
}

const MetricRow: React.FC = () => {
  const cardWidthPercent = (300 / 1208) * 100;
  const rowHeight = "calc(100vh * 158 / 982)";
  const queryClient = useQueryClient();
  const bugsData = queryClient.getQueryData<BugType[]>(["getAllBugs"]);
  const unresolvedBugs = bugsData?.filter((bug) => bug.isActive).length || 0;
  const totalBugs = bugsData?.length || 0;
  const unresolvedPercentage =
    totalBugs > 0 ? (unresolvedBugs / totalBugs) * 100 : 0;
  const topIssueDict: Record<string, IssueCount> = {};
  bugsData
    ?.filter((bug) => bug.isActive && bug.label != null)
    .forEach((bug) => {
      const labelId = bug.label?.labelId;
      if (labelId) {
        if (topIssueDict[labelId]) {
          topIssueDict[labelId].count += 1;
        } else {
          if (bug.label) {
            topIssueDict[labelId] = { count: 1, label: bug.label };
          }
        }
      }
    });
  const sortedTopIssues = Object.values(topIssueDict).sort(
    (a, b) => b.count - a.count
  );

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
        <Typography variant="button" sx={{ mb: 1, color: "grey" }}>
          NEW BUGS
        </Typography>
        <Typography variant="h6">{unresolvedBugs}</Typography>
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
        <Typography variant="button" sx={{ mb: 1, color: "grey" }}>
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
        {bugsData && bugsData.length > 0 ? (
          <>
            {sortedTopIssues.slice(0, 3).map((issue, index) => (
              <React.Fragment key={index}>
                <Stack direction="row" gap={1} alignItems="center">
                  <BulletPoint color={issue.label.color} />
                  <Typography variant="body2">
                    {issue.label.value}: {issue.count}
                  </Typography>
                </Stack>
              </React.Fragment>
            ))}
          </>
        ) : (
          <Typography variant="body2">Currently no bugs</Typography>
        )}
      </Paper>
    </Box>
  );
};

export default MetricRow;

import React from "react";
import { Box, Typography, LinearProgress, Stack } from "@mui/material";
import { BugType, LabelType } from "@/types";
import { useQueryClient } from "@tanstack/react-query";
import MetricBox from "../MetricBox/MetricBox";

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
  const queryClient = useQueryClient();
  const bugsData = queryClient.getQueryData<BugType[]>(["getAllBugs"]);
  const unresolvedBugs = bugsData?.filter((bug) => bug.isActive).length || 0;
  const totalBugs = bugsData?.length || 0;
  const totalActiveBugs = bugsData?.filter((bug) => bug.isActive).length || 0;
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
    <Stack direction="row" gap={3} height="18%" my={2}>
      <MetricBox title="NEW BUGS" content={unresolvedBugs} />
      <MetricBox
        title="UNRESOLVED BUGS"
        content={`${unresolvedBugs}/${totalBugs}`}>
        <LinearProgress
          variant="determinate"
          value={unresolvedPercentage}
          sx={{
            "& .MuiLinearProgress-bar": { backgroundColor: "blue" },
          }}
        />
      </MetricBox>
      <MetricBox title="TOP ISSUES" content="">
        {bugsData && bugsData.length > 0 ? (
          <>
            {sortedTopIssues.slice(0, 3).map((issue, index) => {
              const percentage =
                totalActiveBugs > 0 ? (issue.count / totalActiveBugs) * 100 : 0;
              return (
                <React.Fragment key={index}>
                  <Stack
                    direction="row"
                    gap={1}
                    alignItems="center"
                    justifyContent="space-between">
                    <Stack direction="row" gap={1} alignItems="center">
                      <BulletPoint color={issue.label.color} />
                      <Typography variant="body2">
                        {issue.label.value}:
                      </Typography>
                    </Stack>
                    <Typography variant="body2" sx={{ marginLeft: "auto" }}>
                      {percentage.toFixed(2)}%
                    </Typography>
                  </Stack>
                </React.Fragment>
              );
            })}
          </>
        ) : (
          <Typography variant="body2">Currently no bugs</Typography>
        )}
      </MetricBox>
    </Stack>
  );
};

export default MetricRow;

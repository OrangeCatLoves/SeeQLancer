import React, { useEffect, useState } from "react";

import { Box, Stack, Tab, Tabs, Typography } from "@mui/material";
import theme from "@/theme";
import { green, red } from "@mui/material/colors";
import { BugType, QueryResult } from "@/types";
import WarningRoundedIcon from "@mui/icons-material/WarningRounded";
import DoneAllRoundedIcon from "@mui/icons-material/DoneAllRounded";
import { compareResults } from "@/utilities/utilities";

interface ResultSectionProps {
  bug: BugType;
  results: QueryResult;
}

const ResultSection: React.FC<ResultSectionProps> = ({ bug, results }) => {
  const [currentOutputTab, setCurrentOutputTab] = useState(0);
  const [queryOutputTab, setQueryOutputTab] = useState(0); // The current query output tab
  const [isMatchingResult, setIsMatchingResult] = useState(true);

  useEffect(() => {
    const isMatching = compareResults(results);
    setIsMatchingResult(isMatching);
  }, [results]);

  return (
    <Stack
      sx={{ borderTop: 1, borderColor: "grey.300" }}
      direction={"row"}
      height="220px"
    >
      <Stack width="25%">
        <Tabs
          sx={{ pl: 1 }}
          value={currentOutputTab}
          onChange={(_, newValue) => setCurrentOutputTab(newValue)}
          aria-label="output tab"
        >
          <Tab label="Output" />
          {/* <Tab label="Schema" /> */}
        </Tabs>
        <Box overflow={"scroll"}>
          <Tabs
            sx={{ mt: 1 }}
            orientation="vertical"
            value={queryOutputTab}
            onChange={(_, newValue) => setQueryOutputTab(newValue)}
            aria-label="query output tab"
          >
            {bug.queries?.map((_, index) => (
              <Tab
                key={index}
                sx={{
                  textTransform: "none",
                  "&.Mui-selected": {
                    backgroundColor: "#f0f0f0",
                  },
                  alignItems: "flex-start",
                }}
                label={
                  <Typography variant={"body1"}>
                    Query {index + 1} result
                  </Typography>
                }
              />
            ))}
          </Tabs>
        </Box>
        {(bug.queries ?? []).length > 1 && (
          <Stack
            direction={"row"}
            p={"4px"}
            mt={"auto"}
            alignItems={"center"}
            spacing={1}
            bgcolor={isMatchingResult ? green[100] : red[100]}
          >
            {isMatchingResult ? (
              <DoneAllRoundedIcon
                sx={{ height: "18px", color: theme.palette.success.main }}
              />
            ) : (
              <WarningRoundedIcon
                sx={{ height: "18px", color: theme.palette.error.main }}
              />
            )}
            <Typography
              variant="caption"
              color={
                isMatchingResult
                  ? theme.palette.success.main
                  : theme.palette.error.main
              }
            >
              {isMatchingResult
                ? "Result sets match"
                : "Queries produced different results"}
            </Typography>
          </Stack>
        )}
      </Stack>
      <Box
        width="75%"
        sx={{
          borderLeft: 1,
          borderColor: "grey.300",
        }}
        overflow={"scroll"}
        py={1}
        px={2}
      >
        <Typography
          component={"span"}
          sx={{
            fontFamily: "Monospace",
            fontSize: 12,
            wordWrap: "break-word",
            whiteSpace: "pre-wrap",
            wordBreak: "break-word",
          }}
        >
          {results[queryOutputTab + 1].split("\n").map((item, index) => {
            return (
              <p key={index}>
                {item}
                <br />
              </p>
            );
          })}
        </Typography>
      </Box>
    </Stack>
  );
};

export default ResultSection;

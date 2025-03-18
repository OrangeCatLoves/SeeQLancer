import { Box, Button, Stack, Typography, useTheme } from "@mui/material";
import React from "react";
import { BugType } from "@/types";
interface BugStatCardProps {
  bug: BugType;
}

const BugStatCard: React.FC<BugStatCardProps> = ({ bug }) => {
  const theme = useTheme();
  return (
    <Box
      py={1}
      px={2}
      sx={{ border: 1, borderRadius: "8px", borderColor: "grey.300" }}
    >
      <Stack
        direction="row"
        spacing={2}
        sx={{
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Typography variant="button">
          Test #{bug.testId}
          {bug.testTitle ? `: ${bug.testTitle}` : ""}
        </Typography>
        <Button size="small">View stack trace</Button>
      </Stack>
      <Stack direction="row" mt={1} spacing={3}>
        <Stack flexBasis={"100px"} minWidth={0}>
          <Typography variant="button" color={theme.palette.text.secondary}>
            dbms
          </Typography>
          <Typography
            variant="body2"
            whiteSpace="nowrap"
            textOverflow="ellipsis"
            overflow="hidden"
          >
            postgres
          </Typography>
        </Stack>
        <Stack flexBasis={"100px"} minWidth={0}>
          <Typography variant="button" color={theme.palette.text.secondary}>
            oracle
          </Typography>
          <Typography
            variant="body2"
            whiteSpace="nowrap"
            textOverflow="ellipsis"
            overflow="hidden"
          >
            TLP
          </Typography>
        </Stack>
        <Stack flexBasis={"100px"} minWidth={0}>
          <Typography variant="button" color={theme.palette.text.secondary}>
            seed
          </Typography>
          <Typography
            variant="body2"
            whiteSpace="nowrap"
            textOverflow="ellipsis"
            overflow="hidden"
          >
            -1
          </Typography>
        </Stack>
        <Stack flexBasis={"200px"} minWidth={0}>
          <Typography variant="button" color={theme.palette.text.secondary}>
            error
          </Typography>
          <Typography
            variant="body2"
            whiteSpace="nowrap"
            textOverflow="ellipsis"
            overflow="hidden"
          >
            The size of the result sets mismatch...
          </Typography>
        </Stack>
      </Stack>
    </Box>
  );
};

export default BugStatCard;

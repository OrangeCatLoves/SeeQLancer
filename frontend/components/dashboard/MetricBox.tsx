import React from "react";
import { Box, Typography, LinearProgress, Stack } from "@mui/material";

interface MetricBoxProps {
  title: string;
  content: React.ReactNode;
  children?: React.ReactNode;
}

const MetricBox: React.FC<MetricBoxProps> = ({ title, content, children }) => {
  return (
    <Box boxShadow={3} borderRadius={2} p={2} height="100%" width="25%">
      <Typography variant="button" sx={{ mb: 1, color: "grey" }}>
        {title}
      </Typography>
      <Typography variant="h4" sx={{ mb: 1, fontWeight: "bold" }}>
        {content}
      </Typography>
      {children}
    </Box>
  );
};

export default MetricBox;

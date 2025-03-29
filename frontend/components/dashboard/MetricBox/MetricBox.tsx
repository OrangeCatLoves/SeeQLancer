import React from "react";
import { Box, Typography, useTheme } from "@mui/material";

interface MetricBoxProps {
  title: string;
  content: React.ReactNode;
  children?: React.ReactNode;
}

const MetricBox: React.FC<MetricBoxProps> = ({ title, content, children }) => {
  const theme = useTheme();
  return (
    <Box boxShadow={1} borderRadius={2} p={2} height="100%" width="25%">
      <Typography variant="button" color={theme.palette.text.secondary}>
        {title}
      </Typography>
      <Typography variant="h4" sx={{ mb: 1, mt: 1, fontWeight: "bold" }}>
        {content}
      </Typography>
      {children}
    </Box>
  );
};

export default MetricBox;

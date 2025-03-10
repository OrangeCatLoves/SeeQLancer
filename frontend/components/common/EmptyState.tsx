import theme from "@/theme";
import { Box, Typography } from "@mui/material";
import React from "react";
import Image from "next/image";

interface EmptyStateProps {
  imagePath: string;
  title: string;
  body: string;
}

const EmptyState: React.FC<EmptyStateProps> = ({ imagePath, title, body }) => {
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flex: 1,
        flexDirection: "column",
      }}
    >
      <Image src={imagePath} alt={"no_data"} height={200} width={200} />
      <Typography mt={1} variant="h5" fontWeight={500}>
        {title}
      </Typography>
      <Typography mt={1} variant="body1" color={theme.palette.text.secondary}>
        {body}
      </Typography>
    </Box>
  );
};

export default EmptyState;

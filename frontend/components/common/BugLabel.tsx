import { capitaliseFirstLetter } from "@/utilities";
import { alpha, Chip, Typography } from "@mui/material";
import React from "react";
import { LabelType } from "@/types";

interface LabelProps {
  label: LabelType;
}

const BugLabel: React.FC<LabelProps> = ({ label }) => {
  return (
    <Chip
      size="small"
      sx={{
        bgcolor: alpha(label.color, 0.3),
        color: label.color,
        borderRadius: 1,
      }}
      label={
        <Typography variant="subtitle2">
          {label.value !== ""
            ? capitaliseFirstLetter(label.value)
            : "Empty label"}
        </Typography>
      }
    />
  );
};

export default BugLabel;

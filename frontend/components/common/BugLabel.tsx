import { capitaliseFirstLetter } from "@/utilities";
import { alpha, Chip, Tooltip, Typography } from "@mui/material";
import React from "react";
import { LabelType } from "@/types";

interface LabelProps {
  label: LabelType;
  disableTooltip?: boolean;
}

const BugLabel: React.FC<LabelProps> = ({ label, disableTooltip }) => {
  return (
    <Tooltip title={disableTooltip ? "" : label.description}>
      <Chip
        size="small"
        sx={{
          bgcolor: alpha(label.color, 0.3),
          color: label.color,
          borderRadius: 1,
        }}
        label={
          <Typography
            sx={{ textOverflow: "ellipsis", overflow: "hidden" }}
            variant="subtitle2"
          >
            {label.value !== ""
              ? capitaliseFirstLetter(label.value)
              : "Empty label"}
          </Typography>
        }
      />
    </Tooltip>
  );
};

export default BugLabel;

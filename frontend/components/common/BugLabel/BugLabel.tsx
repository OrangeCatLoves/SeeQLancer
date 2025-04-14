import { capitaliseFirstLetter, isValidHex } from "@/utilities/utilities";
import { alpha, Chip, Tooltip, Typography } from "@mui/material";
import React from "react";
import { LabelType } from "@/types";
import { grey } from "@mui/material/colors";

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
          bgcolor: alpha(
            isValidHex(label.color) ? label.color : grey[500],
            0.3
          ),
          color: isValidHex(label.color) ? label.color : grey[500],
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

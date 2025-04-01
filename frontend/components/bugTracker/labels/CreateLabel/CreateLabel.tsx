import { generateLabelColor, isValidHex } from "@/utilities/utilities";
import { Box, IconButton, Stack, TextField } from "@mui/material";
import React, { Dispatch, SetStateAction } from "react";
import AutorenewIcon from "@mui/icons-material/Autorenew";
import { LabelType } from "@/types";
import { grey } from "@mui/material/colors";
import BugLabel from "../../../common/BugLabel/BugLabel";

interface CreateLabelProps {
  label: LabelType;
  setLabel: Dispatch<SetStateAction<LabelType>>;
}

const CreateLabel: React.FC<CreateLabelProps> = ({ label, setLabel }) => {
  const isValidHexCode = isValidHex(label.color);
  return (
    <Stack gap={2} sx={{ my: 3 }}>
      <TextField
        label="Label"
        variant="outlined"
        value={label.value}
        onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
          setLabel({ ...label, value: event.target.value });
        }}
      />
      <TextField
        label="Description"
        variant="outlined"
        value={label.description}
        onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
          setLabel({ ...label, description: event.target.value });
        }}
      />
      <Stack direction="row" alignItems="center" gap={3}>
        <Stack direction="row" gap={2} alignItems={"center"}>
          <Box
            sx={{
              height: 22,
              width: 22,
              bgcolor: isValidHexCode ? label.color : grey[500],
              borderRadius: "20%",
            }}
          />
          <Stack direction="row" gap={0} alignItems={"center"}>
            <TextField
              error={!isValidHexCode}
              label="Label color"
              variant="standard"
              helperText={
                !isValidHexCode ? "Invalid hex color code" : undefined
              }
              value={label.color}
              onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
                setLabel({ ...label, color: event.target.value });
              }}
            />
            <IconButton
              onClick={() =>
                setLabel({ ...label, color: generateLabelColor() })
              }
              aria-label="refresh color"
            >
              <AutorenewIcon />
            </IconButton>
          </Stack>
        </Stack>
        <BugLabel label={label} />
      </Stack>
    </Stack>
  );
};

export default CreateLabel;

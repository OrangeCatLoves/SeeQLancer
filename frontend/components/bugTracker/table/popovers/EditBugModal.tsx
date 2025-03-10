import {
  Box,
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Modal,
  Select,
  SelectChangeEvent,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import React, { Dispatch, SetStateAction } from "react";
import { BugType, LabelType, SEVERITY } from "@/types";
import BugLabel from "@/components/common/BugLabel";

interface EditBugModalProps {
  selectedBug: BugType;
  setSelectedBug: Dispatch<SetStateAction<BugType | null>>;
  isOpen: boolean;
  handleClose: () => void;
  handleEditBug: (bugId: number) => void;
  labels: LabelType[];
}

const EditBugModal: React.FC<EditBugModalProps> = ({
  isOpen,
  handleClose,
  handleEditBug,
  selectedBug,
  setSelectedBug,
  labels,
}) => {
  return (
    <div>
      <Modal
        open={isOpen}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 500,
            bgcolor: "background.paper",
            p: 3,
          }}
        >
          <Typography id="modal-modal-title" variant="h6" component="h2">
            Edit Bug
          </Typography>
          <Stack gap={2} sx={{ my: 3 }}>
            <TextField
              label="Title"
              variant="outlined"
              value={selectedBug.bugTitle || selectedBug.bugId} // Edit the bug title if it exists
              onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
                setSelectedBug({
                  ...selectedBug,
                  bugTitle: event.target.value,
                });
              }}
            />
            <FormControl fullWidth>
              <InputLabel>Severity</InputLabel>
              <Select
                value={selectedBug.severity?.toLowerCase() || "none"}
                label="Severity"
                onChange={(event: SelectChangeEvent) => {
                  setSelectedBug((prev) => {
                    if (!prev) return null;
                    return {
                      ...prev,
                      severity:
                        event.target.value === "none"
                          ? null
                          : (event.target.value as SEVERITY),
                    };
                  });
                }}
              >
                <MenuItem key="none" value="none">
                  None
                </MenuItem>
                <MenuItem value={SEVERITY.TRIVIAL}>Trivial</MenuItem>
                <MenuItem value={SEVERITY.LOW}>Low</MenuItem>
                <MenuItem value={SEVERITY.MEDIUM}>Medium</MenuItem>
                <MenuItem value={SEVERITY.HIGH}>High</MenuItem>
                <MenuItem value={SEVERITY.CRITICAL}>Critical</MenuItem>
              </Select>
            </FormControl>
            <FormControl fullWidth>
              <InputLabel>Status</InputLabel>
              <Select
                value={selectedBug.isActive ? "active" : "resolved"}
                label="Status"
                onChange={(event: SelectChangeEvent) => {
                  setSelectedBug((prev) => {
                    if (!prev) return null;
                    return {
                      ...prev,
                      isActive: event.target.value === "active",
                    };
                  });
                }}
              >
                <MenuItem value={"active"}>Active</MenuItem>
                <MenuItem value={"resolved"}>Resolved</MenuItem>
              </Select>
            </FormControl>
            <FormControl fullWidth>
              <InputLabel>Label</InputLabel>
              <Select
                value={selectedBug.label?.labelId.toString() || "none"}
                label="Label"
                onChange={(event: SelectChangeEvent) => {
                  setSelectedBug((prev) => {
                    if (!prev) return null;
                    const selectedLabel = labels.find(
                      (label) => label.labelId.toString() === event.target.value
                    );
                    return {
                      ...prev,
                      label: selectedLabel ?? null,
                    };
                  });
                }}
              >
                <MenuItem key="none" value="none">
                  None
                </MenuItem>
                {labels.map((label) => (
                  <MenuItem
                    key={label.labelId}
                    value={label.labelId.toString()}
                  >
                    <BugLabel label={label} />
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Stack>
          <Stack direction="row" justifyContent="end">
            <Button variant="text" onClick={handleClose}>
              Cancel
            </Button>
            <Button
              variant="text"
              onClick={() => handleEditBug(selectedBug.bugId)}
            >
              Save
            </Button>
          </Stack>
        </Box>
      </Modal>
    </div>
  );
};

export default EditBugModal;

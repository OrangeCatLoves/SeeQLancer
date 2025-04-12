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
import React, { Dispatch, SetStateAction, useState } from "react";
import { BugType, LabelType, SEVERITY } from "@/types";
import BugLabel from "@/components/common/BugLabel/BugLabel";
import _ from "lodash";

interface EditBugModalProps {
  selectedBug: BugType;
  setSelectedBug: Dispatch<SetStateAction<BugType | null>>;
  isOpen: boolean;
  handleClose: () => void;
  handleEditBug: (bugId: number, editedBug: BugType) => void;
  labels: LabelType[];
}

const EditBugModal: React.FC<EditBugModalProps> = ({
  isOpen,
  handleClose,
  handleEditBug,
  selectedBug,
  labels,
}) => {
  const [editedBug, setEditedBug] = useState<BugType>(selectedBug); // Create a copy of the original bug for editing
  const hasChanges = !_.isEqual(selectedBug, editedBug); // Check if changes were made
  const isValidForm = editedBug.bugTitle !== "";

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
              value={editedBug.bugTitle ?? selectedBug.bugId} // Edit the bug title if it exists
              onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
                setEditedBug((prev) => {
                  return {
                    ...prev,
                    bugTitle: event.target.value,
                  };
                });
              }}
              error={editedBug.bugTitle === ""}
              helperText={
                editedBug.bugTitle === ""
                  ? "A bug must have a title"
                  : undefined
              }
            />
            <FormControl fullWidth>
              <InputLabel>Severity</InputLabel>
              <Select
                data-testid="select-severity"
                value={editedBug.severity?.toLowerCase() || "none"}
                label="Severity"
                onChange={(event: SelectChangeEvent) => {
                  setEditedBug((prev) => {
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
                <MenuItem key="none" value="none" data-testid="severity">
                  None
                </MenuItem>
                <MenuItem value={SEVERITY.TRIVIAL} data-testid="severity">
                  Trivial
                </MenuItem>
                <MenuItem value={SEVERITY.LOW} data-testid="severity">
                  Low
                </MenuItem>
                <MenuItem value={SEVERITY.MEDIUM} data-testid="severity">
                  Medium
                </MenuItem>
                <MenuItem value={SEVERITY.HIGH} data-testid="severity">
                  High
                </MenuItem>
                <MenuItem value={SEVERITY.CRITICAL} data-testid="severity">
                  Critical
                </MenuItem>
              </Select>
            </FormControl>
            <FormControl fullWidth>
              <InputLabel>Status</InputLabel>
              <Select
                value={editedBug.isActive ? "active" : "resolved"}
                label="Status"
                data-testid="select-status"
                onChange={(event: SelectChangeEvent) => {
                  setEditedBug((prev) => {
                    return {
                      ...prev,
                      isActive: event.target.value === "active",
                    };
                  });
                }}
              >
                <MenuItem value={"active"} data-testid="status">
                  Active
                </MenuItem>
                <MenuItem value={"resolved"} data-testid="status">
                  Resolved
                </MenuItem>
              </Select>
            </FormControl>
            <FormControl fullWidth>
              <InputLabel>Label</InputLabel>
              <Select
                data-testid="select-label"
                value={editedBug.label?.labelId.toString() || "none"}
                label="Label"
                onChange={(event: SelectChangeEvent) => {
                  setEditedBug((prev) => {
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
                <MenuItem key="none" value="none" data-testid="label">
                  None
                </MenuItem>
                {labels.map((label) => (
                  <MenuItem
                    data-testid="label"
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
              disabled={!hasChanges || !isValidForm}
              variant="text"
              onClick={() => handleEditBug(selectedBug.bugId, editedBug)}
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

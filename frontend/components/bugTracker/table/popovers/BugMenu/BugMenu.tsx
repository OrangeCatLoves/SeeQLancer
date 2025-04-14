import { Box, Button, Divider, MenuItem } from "@mui/material";
import React from "react";
import EditIcon from "@mui/icons-material/Edit";
import CustomMenu from "../../../../common/CustomMenu/CustomMenu";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import DeleteIcon from "@mui/icons-material/Delete";
import CancelIcon from "@mui/icons-material/Cancel";

import { BugType } from "@/types";

interface BugMenuProps {
  allowEdit?: boolean;
  selectedBug: BugType;
  anchorEl: HTMLElement | null;
  isOpen: boolean;
  handleClose: () => void;
  handleEditBugModalOpen?: () => void;
  handleDeleteBug: () => void;
  handleMarkResolved: () => void;
}

const BugMenu: React.FC<BugMenuProps> = ({
  allowEdit,
  selectedBug,
  anchorEl,
  isOpen,
  handleClose,
  handleEditBugModalOpen,
  handleDeleteBug,
  handleMarkResolved,
}) => {
  return (
    <CustomMenu anchorEl={anchorEl} open={isOpen} onClose={handleClose}>
      {(allowEdit === undefined || allowEdit) && (
        <MenuItem onClick={handleEditBugModalOpen} disableRipple>
          <EditIcon />
          Edit
        </MenuItem>
      )}
      <MenuItem
        onClick={() => {
          handleDeleteBug();
          handleClose();
        }}
        disableRipple
      >
        <DeleteIcon />
        Delete
      </MenuItem>
      <Divider sx={{ my: 0.5 }} />
      <Box sx={{ display: "flex", justifyContent: "center", px: 1, mb: 0.5 }}>
        <Button
          onClick={() => {
            handleMarkResolved();
            handleClose();
          }}
          startIcon={
            selectedBug.isActive ? <CheckCircleIcon /> : <CancelIcon />
          }
          fullWidth
        >
          {selectedBug.isActive ? "Mark resolved" : "Mark unresolved"}
        </Button>
      </Box>
    </CustomMenu>
  );
};

export default BugMenu;

import { Box, Button, Divider, MenuItem } from "@mui/material";
import React from "react";
import EditIcon from "@mui/icons-material/Edit";
import CustomMenu from "../../../common/CustomMenu";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import DeleteIcon from "@mui/icons-material/Delete";

interface BugMenuProps {
  anchorEl: HTMLElement | null;
  isOpen: boolean;
  handleClose: () => void;
  handleEditBugModalOpen: () => void;
}

const BugMenu: React.FC<BugMenuProps> = ({
  anchorEl,
  isOpen,
  handleClose,
  handleEditBugModalOpen,
}) => {
  return (
    <CustomMenu anchorEl={anchorEl} open={isOpen} onClose={handleClose}>
      <MenuItem onClick={handleEditBugModalOpen} disableRipple>
        <EditIcon />
        Edit
      </MenuItem>
      <MenuItem onClick={handleClose} disableRipple>
        <DeleteIcon />
        Delete
      </MenuItem>
      <Divider sx={{ my: 0.5 }} />
      <Box sx={{ display: "flex", justifyContent: "center", px: 1, mb: 0.5 }}>
        <Button onClick={handleClose} startIcon={<CheckCircleIcon />} fullWidth>
          Mark Resolved
        </Button>
      </Box>
    </CustomMenu>
  );
};

export default BugMenu;

import { MenuItem } from "@mui/material";
import React from "react";
import EditIcon from "@mui/icons-material/Edit";
import CustomMenu from "../../../common/CustomMenu/CustomMenu";
import DeleteIcon from "@mui/icons-material/Delete";

interface DBMenuProps {
  anchorEl: HTMLElement | null;
  isOpen: boolean;
  handleClose: () => void;
  handleEditModalOpen: () => void;
  handleDeleteDB: () => void;
}

const DBMenu: React.FC<DBMenuProps> = ({
  anchorEl,
  isOpen,
  handleClose,
  handleEditModalOpen,
  handleDeleteDB,
}) => {
  return (
    <CustomMenu anchorEl={anchorEl} open={isOpen} onClose={handleClose}>
      <MenuItem onClick={handleEditModalOpen} disableRipple>
        <EditIcon />
        Edit
      </MenuItem>
      <MenuItem
        onClick={() => {
          handleDeleteDB();
          handleClose();
        }}
        disableRipple
      >
        <DeleteIcon />
        Delete
      </MenuItem>
    </CustomMenu>
  );
};

export default DBMenu;

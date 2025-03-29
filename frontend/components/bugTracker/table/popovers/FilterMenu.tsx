import {
  Button,
  ListItemIcon,
  Menu,
  MenuItem,
  MenuList,
  Typography,
} from "@mui/material";
import React, { Dispatch, SetStateAction } from "react";
import BugLabel from "../../../common/BugLabel/BugLabel";
import { Check } from "@mui/icons-material";
import { LabelType } from "@/types";

interface FilterMenuProps {
  labels: LabelType[];
  anchorEl: HTMLElement | null;
  isOpen: boolean;
  handleClose: () => void;
  selectedLabels: number[];
  setSelectedLabels: Dispatch<SetStateAction<number[]>>;
  handleLabelFilterChange: (labelId: number) => void;
  handleClearLabelFilters: () => void;
}

const FilterMenu: React.FC<FilterMenuProps> = ({
  labels,
  anchorEl,
  isOpen,
  handleClose,
  selectedLabels,
  handleLabelFilterChange,
  handleClearLabelFilters,
}) => {
  return (
    <Menu
      anchorEl={anchorEl}
      open={isOpen}
      onClose={handleClose}
      slotProps={{
        paper: {
          style: {
            maxHeight: "250px",
          },
        },
      }}
    >
      <Typography variant="subtitle2" sx={{ px: 2, pt: 1 }}>
        Filter by label
      </Typography>
      <MenuList>
        {labels.map((label, index) => {
          const isSelected = selectedLabels.includes(label.labelId);
          return (
            <MenuItem
              onClick={() => handleLabelFilterChange(label.labelId)}
              key={index}
              sx={{
                height: "45px",
                borderRadius: 1,
              }}
            >
              <ListItemIcon
                sx={{
                  visibility: isSelected ? "visible" : "hidden",
                }}
              >
                <Check />
              </ListItemIcon>
              <BugLabel label={label} disableTooltip />
            </MenuItem>
          );
        })}
      </MenuList>
      <Button onClick={handleClearLabelFilters} sx={{ ml: 2 }} variant="text">
        Clear filters
      </Button>
    </Menu>
  );
};

export default FilterMenu;

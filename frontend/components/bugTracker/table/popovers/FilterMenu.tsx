import {
  Box,
  Button,
  Chip,
  FormControl,
  InputLabel,
  ListItemIcon,
  Menu,
  MenuItem,
  MenuList,
  OutlinedInput,
  Select,
  SelectChangeEvent,
  Stack,
  Tab,
  Tabs,
  Typography,
} from "@mui/material";
import React, { Dispatch, SetStateAction, useState } from "react";
import BugLabel from "../../../common/BugLabel/BugLabel";
import { Check } from "@mui/icons-material";
import { LabelType, SEVERITY, TestRun } from "@/types";
import { capitaliseFirstLetter } from "@/utilities/utilities";
import theme from "@/theme";

interface FilterMenuProps {
  tests: TestRun[];
  labels: LabelType[];
  anchorEl: HTMLElement | null;
  isOpen: boolean;
  handleClose: () => void;
  selectedLabels: number[];
  selectedTests: number[];
  selectedSeverities: SEVERITY[];
  setSelectedLabels: Dispatch<SetStateAction<number[]>>;
  setSelectedTests: Dispatch<SetStateAction<number[]>>;
  handleLabelFilterChange: (labelId: number) => void;
  handleTestFilterChange: (testId: number) => void;
  handleSeverityFilterChange: (event: SelectChangeEvent<SEVERITY[]>) => void;
  handleClearFilters: () => void;
  handleDeleteSeverityFilter: (severity: SEVERITY) => void;
}

const FilterMenu: React.FC<FilterMenuProps> = ({
  tests,
  labels,
  anchorEl,
  isOpen,
  handleClose,
  selectedLabels,
  selectedTests,
  selectedSeverities,
  handleLabelFilterChange,
  handleTestFilterChange,
  handleSeverityFilterChange,
  handleDeleteSeverityFilter,
  handleClearFilters,
}) => {
  const [currentTab, setCurrentTab] = useState(0);

  const handleTabChange = (_: React.SyntheticEvent, newValue: number) => {
    setCurrentTab(newValue);
  };

  return (
    <Menu
      anchorEl={anchorEl}
      open={isOpen}
      onClose={handleClose}
      slotProps={{
        paper: {
          style: {
            width: "350px",
          },
        },
      }}
    >
      <Stack px={2} py={1}>
        <Typography variant="h6">Apply Filters</Typography>
        <Tabs value={currentTab} onChange={handleTabChange}>
          <Tab label="Tests" />
          <Tab label="Labels" />
        </Tabs>
        <Box maxHeight={"200px"} overflow={"scroll"}>
          <MenuList>
            {currentTab === 1 && labels.length === 0 ? (
                <Box
                    sx={{
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      height: "50px",
                    }}
                >
                  <Typography variant="body1" color={theme.palette.text.secondary}>
                    No existing labels.
                  </Typography>
                </Box>
            ) : (
              currentTab === 1 && labels.map((label, index) => {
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
              }))}
            {currentTab === 0 &&
              tests.map((test, index) => {
                const isSelected = selectedTests.includes(test.testId);
                return (
                  <MenuItem
                    onClick={() => handleTestFilterChange(test.testId)}
                    key={index}
                    sx={{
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
                    <Typography variant="body2">
                      Test #{test.testId}
                      {test.testName ? `: ${test.testName}` : ""}
                    </Typography>
                  </MenuItem>
                );
              })}
          </MenuList>
        </Box>
        <FormControl>
          <InputLabel size="small">Severity</InputLabel>
          <Select
            size="small"
            multiple
            value={selectedSeverities}
            onChange={handleSeverityFilterChange}
            input={<OutlinedInput label="Severity" />}
            renderValue={(selected) => (
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                {selected.map((value) => (
                  <Chip
                    variant="outlined"
                    key={value}
                    label={capitaliseFirstLetter(value.toLowerCase())}
                    onDelete={(e) => {
                      e.stopPropagation();
                      handleDeleteSeverityFilter(value);
                    }}
                    onMouseDown={(e) => {
                      e.stopPropagation();
                    }}
                  />
                ))}
              </Box>
            )}
          >
            {(Object.keys(SEVERITY) as Array<keyof typeof SEVERITY>).map(
              (key) => {
                const value = SEVERITY[key];
                return (
                  <MenuItem key={value} value={key}>
                    {capitaliseFirstLetter(key.toLowerCase())}
                  </MenuItem>
                );
              }
            )}
          </Select>
        </FormControl>
        <Button onClick={handleClearFilters} variant="text" sx={{ mt: 1 }}>
          Clear filters
        </Button>
      </Stack>
    </Menu>
  );
};

export default FilterMenu;

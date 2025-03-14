"use client";
import PageHeader from "@/components/header/PageHeader";
import {
  Tabs,
  Tab,
  Container,
  Paper,
  IconButton,
  Tooltip,
  Typography,
  useTheme,
  Stack,
  Badge,
} from "@mui/material";
import React from "react";
import { SyntheticEvent, useState } from "react";
import DeleteIcon from "@mui/icons-material/Delete";

import FilterListIcon from "@mui/icons-material/FilterList";
import { bugData } from "@/data";
import BugTable from "@/components/bugTracker/table/BugTable";
import ManageLabelsModal from "@/components/bugTracker/labels/ManageLabelsModal";
import { BugType } from "@/types";
import FilterMenu from "@/components/bugTracker/table/popovers/FilterMenu";
import EditBugModal from "@/components/bugTracker/table/popovers/EditBugModal";

export default function BugTracker() {
  const theme = useTheme();
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null); // Filter menu anchor
  const [isManageLabelModalOpen, setIsManageLabelModalOpen] = useState(false);
  const [isEditBugModalOpen, setIsEditBugModalOpen] = useState(false);

  const [tabValue, setTabValue] = useState(0); // The current bugStatus tab
  const [selectedRows, setSelectedRows] = useState<readonly string[]>([]); // Selected table rows
  const [currentPage, setCurrentPage] = useState(0); // Current table page
  const [selectedLabels, setSelectedLabels] = useState<string[]>([]); // The applied label filters

  const [selectedBug, setSelectedBug] = useState<BugType | null>(null); // Used when editing a bug

  // -- Modal handlers --
  const handleEditBugModalClose = () => {
    setIsEditBugModalOpen(false);
    setSelectedBug(null);
  };

  // -- Table display handlers --
  const isBugInActiveTab = (bug: BugType) => bug.isActive === (tabValue === 0);
  const isBugMatchingSelectedLabels = (bug: BugType) => {
    if (selectedLabels.length === 0) return true;
    return selectedLabels.includes(bug.label?.labelId ?? "");
  };

  // filter bugs based on labels and bugStatus
  const bugs = bugData.filter(
    (bug) => isBugInActiveTab(bug) && isBugMatchingSelectedLabels(bug)
  );

  const handleTabChange = (_: SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
    setCurrentPage(0);
  };

  // -- Filtering handlers --
  const open = Boolean(anchorEl);

  const handleFilterOpen = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleFilterClose = () => {
    setAnchorEl(null);
  };

  const handleLabelFilterChange = (labelId: string) => {
    if (selectedLabels.includes(labelId)) {
      setSelectedLabels((prev) =>
        prev.filter((selectedId) => selectedId !== labelId)
      );
    } else {
      setSelectedLabels((prev) => [...prev, labelId]);
    }
  };

  const handleClearLabelFilters = () => {
    setSelectedLabels([]);
  };

  return (
    <Container>
      <ManageLabelsModal
        isOpen={isManageLabelModalOpen}
        setIsOpen={setIsManageLabelModalOpen}
      />
      {selectedBug && (
        <EditBugModal
          selectedBug={selectedBug}
          setSelectedBug={setSelectedBug}
          isOpen={isEditBugModalOpen}
          handleClose={handleEditBugModalClose}
        />
      )}
      <FilterMenu
        anchorEl={anchorEl}
        isOpen={open}
        handleClose={handleFilterClose}
        selectedLabels={selectedLabels}
        setSelectedLabels={setSelectedLabels}
        handleLabelFilterChange={handleLabelFilterChange}
        handleClearLabelFilters={handleClearLabelFilters}
      />
      <PageHeader
        title="Bug Tracker"
        buttonName="Manage labels"
        onButtonClick={() => setIsManageLabelModalOpen(true)}
      />
      <Paper sx={{ mt: 2, px: 2, py: 1 }}>
        <Stack direction="row" justifyContent="space-between">
          <Tabs
            value={tabValue}
            onChange={handleTabChange}
            aria-label="bug bugStatus tab"
          >
            <Tab label="Active" />
            <Tab label="Resolved" />
          </Tabs>
          <Stack direction="row" alignItems="center" gap={1}>
            {selectedRows.length > 0 && (
              <Typography
                color={theme.palette.text.secondary}
                variant="subtitle1"
                component="div"
              >
                {selectedRows.length} selected
              </Typography>
            )}
            {selectedRows.length > 0 ? (
              <Tooltip title="Delete">
                <IconButton>
                  <DeleteIcon />
                </IconButton>
              </Tooltip>
            ) : (
              <Tooltip title="Filter list">
                <IconButton onClick={handleFilterOpen}>
                  <Badge color="secondary" badgeContent={selectedLabels.length}>
                    <FilterListIcon />
                  </Badge>
                </IconButton>
              </Tooltip>
            )}
          </Stack>
        </Stack>
        <BugTable
          data={bugs}
          selectedRows={selectedRows}
          setSelectedRows={setSelectedRows}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          selectedBug={selectedBug}
          setSelectedBug={setSelectedBug}
          setIsEditBugModalOpen={setIsEditBugModalOpen}
        />
      </Paper>
    </Container>
  );
}

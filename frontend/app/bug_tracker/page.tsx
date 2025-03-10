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
  Box,
  CircularProgress,
} from "@mui/material";
import React from "react";
import { SyntheticEvent, useState } from "react";
import DeleteIcon from "@mui/icons-material/Delete";

import FilterListIcon from "@mui/icons-material/FilterList";
import BugTable from "@/components/bugTracker/table/BugTable";
import ManageLabelsModal from "@/components/bugTracker/labels/ManageLabelsModal";
import { BugType, LabelType } from "@/types";
import FilterMenu from "@/components/bugTracker/table/popovers/FilterMenu";
import EditBugModal from "@/components/bugTracker/table/popovers/EditBugModal";
import { useQuery } from "@tanstack/react-query";
import { createApiRequest } from "@/services/apiService";
import { useNotification } from "@/context/NotificationContext";
import { API_URLS } from "@/constants";
import EmptyState from "@/components/common/EmptyState";

export default function BugTracker() {
  const theme = useTheme();
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null); // Filter menu anchor
  const [isManageLabelModalOpen, setIsManageLabelModalOpen] = useState(false);
  const [isEditBugModalOpen, setIsEditBugModalOpen] = useState(false);

  const [tabValue, setTabValue] = useState(0); // The current status tab
  const [selectedRows, setSelectedRows] = useState<readonly number[]>([]); // Selected table rows
  const [currentPage, setCurrentPage] = useState(0); // Current table page
  const [selectedLabels, setSelectedLabels] = useState<number[]>([]); // The applied label filters

  const [selectedBug, setSelectedBug] = useState<BugType | null>(null); // Used when editing a bug

  const { showNotification } = useNotification();

  const fetchBugs = () =>
    createApiRequest<BugType[]>(API_URLS.bugs.get, "GET", showNotification);

  const { isPending, data: bugsData } = useQuery({
    queryKey: ["getAllBugs"],
    queryFn: fetchBugs,
  });

  // -- Modal handlers --
  const handleEditBugModalClose = () => {
    setIsEditBugModalOpen(false);
    setSelectedBug(null);
  };

  // -- Table display handlers --
  const isBugInActiveTab = (bug: BugType) => bug.isActive === (tabValue === 0);
  const isBugMatchingSelectedLabels = (bug: BugType) => {
    if (selectedLabels.length === 0) return true;
    return selectedLabels.includes(bug.label?.labelId ?? -1);
  };

  // filter bugs based on labels and status
  const bugs = bugsData
    ? bugsData.filter(
        (bug) => isBugInActiveTab(bug) && isBugMatchingSelectedLabels(bug)
      )
    : [];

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

  const handleLabelFilterChange = (labelId: number) => {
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
    <Container sx={{ display: "flex", flexDirection: "column" }}>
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
      {isPending ? (
        // display loading indicator
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            flex: 1,
          }}
        >
          <CircularProgress />
        </Box>
      ) : bugsData?.length === 0 ? (
        <EmptyState
          imagePath={"no_data.svg"}
          title={"No bugs detected"}
          body={"SQLancer did not find any bugs!"}
        />
      ) : (
        <Paper sx={{ mt: 2, px: 2, py: 1 }}>
          <Stack direction="row" justifyContent="space-between">
            <Tabs
              value={tabValue}
              onChange={handleTabChange}
              aria-label="bug status tab"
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
                  {selectedRows.length} bugs selected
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
                    <Badge
                      color="secondary"
                      badgeContent={selectedLabels.length}
                    >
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
      )}
    </Container>
  );
}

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
  SelectChangeEvent,
} from "@mui/material";
import React from "react";
import { SyntheticEvent, useState } from "react";
import DeleteIcon from "@mui/icons-material/Delete";

import FilterListIcon from "@mui/icons-material/FilterList";
import BugTable from "@/components/bugTracker/table/BugTable";
import ManageLabelsModal from "@/components/bugTracker/labels/ManageLabelsModal";
import { BugType, LabelType, SEVERITY, TestRun } from "@/types";
import FilterMenu from "@/components/bugTracker/table/popovers/FilterMenu";
import EditBugModal from "@/components/bugTracker/table/popovers/EditBugModal/EditBugModal";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createApiRequest } from "@/services/apiService";
import { useNotification } from "@/context/NotificationContext";
import { API_URLS } from "@/constants";
import EmptyState from "@/components/common/EmptyState/EmptyState";
import { useRouter, useSearchParams, usePathname } from "next/navigation";

export default function BugTracker() {
  const theme = useTheme();

  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  const testIdFilter = searchParams.get("testId");

  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null); // Filter menu anchor
  const [isManageLabelModalOpen, setIsManageLabelModalOpen] = useState(false);
  const [isEditBugModalOpen, setIsEditBugModalOpen] = useState(false);

  const [tabValue, setTabValue] = useState(0); // The current status tab
  const [selectedRows, setSelectedRows] = useState<readonly number[]>([]); // Selected table rows
  const [currentPage, setCurrentPage] = useState(0); // Current table page
  const [selectedLabels, setSelectedLabels] = useState<number[]>([]); // The applied label id filters
  const [selectedTests, setSelectedTests] = useState<number[]>(
    testIdFilter ? [Number(testIdFilter)] : []
  ); // The applied test id filters
  const [selectedSeverities, setSelectedSeverities] = useState<SEVERITY[]>([]);

  const handleRemoveSearchParam = () => {
    const params = new URLSearchParams(searchParams);
    params.delete("testId");
    const newUrl = params.toString()
      ? `${pathname}?${params.toString()}`
      : pathname;
    router.push(newUrl);
  };

  const [selectedBug, setSelectedBug] = useState<BugType | null>(null); // The bug being edited is saved here

  const { showNotification } = useNotification();
  const queryClient = useQueryClient();

  /**
   * Fetches all bugs from the API.
   * @returns {Promise<BugType[]>} A promise that resolves to an array of bugs.
   */
  const fetchBugs = () =>
    createApiRequest<BugType[]>(API_URLS.bugs.get, "GET", showNotification);

  const fetchTestRuns = () =>
    createApiRequest<TestRun[]>(API_URLS.tests.get, "GET", showNotification);

  /**
   * Edits an existing bug by sending an update request to the API.
   * @param {Object} params - The parameters for the edit request.
   * @param {number} params.bugId - The ID of the bug to be updated.
   * @param {BugType} params.editedBug - The updated bug data.
   * @returns {Promise<BugType>} A promise that resolves to the updated bug.
   */
  const editBug = ({
    bugId,
    editedBug,
  }: {
    bugId: number;
    editedBug: BugType;
  }) =>
    createApiRequest<BugType>(
      `${API_URLS.bugs.edit}/${bugId}`,
      "PUT",
      showNotification,
      {
        bugTitle: editedBug.bugTitle,
        isActive: editedBug.isActive,
        labelId: editedBug.label?.labelId ?? null,
        severity: editedBug.severity,
      }
    );

  /**
   * Deletes a bug by its ID.
   * @param {number} bugId - The ID of the bug to be deleted.
   * @returns {Promise<BugType>} A promise that resolves when the bug is deleted.
   */
  const deleteBug = (bugId: number) =>
    createApiRequest<BugType>(
      `${API_URLS.bugs.delete}/${bugId}`,
      "DELETE",
      showNotification
    );

  /**
   * Fetches all available labels from the API.
   * @returns {Promise<LabelType[]>} A promise that resolves to an array of labels.
   */
  const fetchLabels = () =>
    createApiRequest<LabelType[]>(API_URLS.labels.get, "GET", showNotification);

  /**
   * Fetches all bug reports using React Query.
   */
  const { isPending: isPendingBugs, data: bugsData } = useQuery({
    queryKey: ["getAllBugs"],
    queryFn: fetchBugs,
  });

  /**
   * Fetches all labels using React Query.
   */
  const { isPending: isPendingLabels, data: labelsData } = useQuery({
    queryKey: ["getAllLabels"],
    queryFn: fetchLabels,
  });

  /**
   * Fetches all test runs using React Query.
   */
  const { data: testRunsData } = useQuery({
    queryKey: ["getAllTests"],
    queryFn: fetchTestRuns,
  });

  /**
   * React Query mutation for editing a bug.
   * Calls `editBug` function and invalidates the 'getAllBugs' query on success.
   */
  const editBugMutation = useMutation({
    mutationFn: editBug,
    /**
     * Called when the update is successful.
     * Closes the edit modal and refreshes the bug list.
     */
    onSuccess: () => {
      handleEditBugModalClose();
      queryClient.invalidateQueries({ queryKey: ["getAllBugs"] });
    },
  });

  /**
   * React Query mutation for deleting a bug.
   * Calls 'deleteBug' function and invalidates the 'getAllBugs' query on success.
   */
  const deleteBugMutation = useMutation({
    mutationFn: deleteBug,
    /**
     * Called when the deletion is successful.
     * Refreshes the bug list to reflect the deletion.
     */
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["getAllBugs"] });
      setSelectedRows([]);
    },
  });

  /**
   * Handles deleting a single selected bug.
   * Calls the delete mutation function.
   */
  const handleDeleteBug = () => {
    if (selectedBug) deleteBugMutation.mutate(selectedBug.bugId);
  };

  /**
   * Handles mass deletion of selected bugs.
   * After deletion, clears the selection.
   */
  const handleMassDeleteBug = async () => {
    await Promise.all(
      selectedRows.map((bugId) => deleteBugMutation.mutate(bugId))
    );
    setSelectedRows([]);
  };

  /**
   * Handles marking a bug as resolved or active.
   * Toggles the `isActive` status of the selected bug.
   */
  const handleMarkResolved = () => {
    if (!selectedBug) return;
    editBugMutation.mutate({
      bugId: selectedBug.bugId,
      editedBug: {
        ...selectedBug,
        isActive: selectedBug.isActive ? false : true,
      },
    });
  };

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
  const isBugMatchingSelectedTests = (bug: BugType) => {
    if (selectedTests.length === 0) return true;
    return selectedTests.includes(bug.testId);
  };
  const isBugMatchingSelectedSeverities = (bug: BugType) => {
    if (selectedSeverities.length === 0) return true;
    if (!bug.severity) return false;
    return selectedSeverities.includes(bug.severity);
  };

  // filter bugs based on labels and status
  const bugs = bugsData
    ? bugsData.filter(
        (bug) =>
          isBugInActiveTab(bug) &&
          isBugMatchingSelectedLabels(bug) &&
          isBugMatchingSelectedTests(bug) &&
          isBugMatchingSelectedSeverities(bug)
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
    if (testIdFilter) {
      handleRemoveSearchParam();
    }
  };

  const handleFilterClose = () => {
    setAnchorEl(null);
  };

  const handleLabelFilterChange = (labelId: number) => {
    setCurrentPage(0);
    if (selectedLabels.includes(labelId)) {
      setSelectedLabels((prev) =>
        prev.filter((selectedId) => selectedId !== labelId)
      );
    } else {
      setSelectedLabels((prev) => [...prev, labelId]);
    }
  };

  const handleTestFilterChange = (testId: number) => {
    setCurrentPage(0);
    if (selectedTests.includes(testId)) {
      setSelectedTests((prev) =>
        prev.filter((selectedId) => selectedId !== testId)
      );
    } else {
      setSelectedTests((prev) => [...prev, testId]);
    }
  };

  const handleSeverityFilterChange = (
    event: SelectChangeEvent<typeof selectedSeverities>
  ) => {
    setCurrentPage(0);
    const {
      target: { value },
    } = event;
    if (typeof value !== "string") {
      setSelectedSeverities(value);
    }
  };

  const handleDeleteSeverityFilter = (filterToDelete: SEVERITY) => {
    setSelectedSeverities((prev) =>
      prev.filter((severity) => severity !== filterToDelete)
    );
  };

  const handleClearFilters = () => {
    setSelectedLabels([]);
    setSelectedTests([]);
    setSelectedSeverities([]);
  };

  return (
    <Container sx={{ display: "flex", flexDirection: "column" }}>
      <ManageLabelsModal
        isLoadingLabels={isPendingLabels}
        labels={labelsData ?? []}
        isOpen={isManageLabelModalOpen}
        setIsOpen={setIsManageLabelModalOpen}
      />
      {selectedBug && (
        <EditBugModal
          labels={labelsData ?? []}
          selectedBug={selectedBug}
          setSelectedBug={setSelectedBug}
          isOpen={isEditBugModalOpen}
          handleClose={handleEditBugModalClose}
          handleEditBug={(bugId, editedBug) =>
            editBugMutation.mutate({ bugId, editedBug })
          }
        />
      )}
      <FilterMenu
        tests={testRunsData ?? []}
        labels={labelsData ?? []}
        anchorEl={anchorEl}
        isOpen={open}
        handleClose={handleFilterClose}
        selectedTests={selectedTests}
        selectedSeverities={selectedSeverities}
        selectedLabels={selectedLabels}
        setSelectedTests={setSelectedTests}
        setSelectedLabels={setSelectedLabels}
        handleLabelFilterChange={handleLabelFilterChange}
        handleTestFilterChange={handleTestFilterChange}
        handleSeverityFilterChange={handleSeverityFilterChange}
        handleClearFilters={handleClearFilters}
        handleDeleteSeverityFilter={handleDeleteSeverityFilter}
      />
      <PageHeader
        title="Bug Tracker"
        buttonName="Manage labels"
        onButtonClick={() => setIsManageLabelModalOpen(true)}
      />
      {isPendingBugs ? (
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
                  <IconButton onClick={handleMassDeleteBug}>
                    <DeleteIcon />
                  </IconButton>
                </Tooltip>
              ) : (
                <Tooltip title="Filter list">
                  <IconButton onClick={handleFilterOpen}>
                    <Badge
                      color="secondary"
                      badgeContent={
                        selectedLabels.length +
                        selectedTests.length +
                        selectedSeverities.length
                      }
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
            selectedBug={selectedBug}
            selectedRows={selectedRows}
            setSelectedRows={setSelectedRows}
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
            setSelectedBug={setSelectedBug}
            setIsEditBugModalOpen={setIsEditBugModalOpen}
            handleDeleteBug={handleDeleteBug}
            handleMarkResolved={handleMarkResolved}
          />
        </Paper>
      )}
    </Container>
  );
}

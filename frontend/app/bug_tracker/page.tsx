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
} from "@mui/material";
import React from "react";
import { SyntheticEvent, useState } from "react";
import DeleteIcon from "@mui/icons-material/Delete";

import FilterListIcon from "@mui/icons-material/FilterList";
import { bugData } from "@/data";
import BugTable from "@/components/bugTracker/BugTable";
import ManageLabelsModal from "@/components/bugTracker/ManageLabelsModal";

export default function BugTracker() {
  const theme = useTheme();

  const [tabValue, setTabValue] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedRows, setSelectedRows] = useState<readonly string[]>([]);
  const [currentPage, setCurrentPage] = useState(0);

  const bugs = bugData.filter((bug) =>
    tabValue === 0 ? bug.isActive : !bug.isActive
  );

  const handleTabChange = (_: SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
    setCurrentPage(0);
  };

  return (
    <Container>
      <ManageLabelsModal isOpen={isModalOpen} setIsOpen={setIsModalOpen} />
      <PageHeader
        title="Bug Tracker"
        buttonName="Manage labels"
        onButtonClick={() => setIsModalOpen(true)}
      />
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
                <IconButton>
                  <FilterListIcon />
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
        />
      </Paper>
    </Container>
  );
}

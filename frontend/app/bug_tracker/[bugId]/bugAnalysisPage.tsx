"use client";
import {
  Box,
  Button,
  Chip,
  CircularProgress,
  Container,
  FormControlLabel,
  IconButton,
  Stack,
  Switch,
  Tooltip,
  Typography,
} from "@mui/material";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import RefreshRoundedIcon from "@mui/icons-material/RefreshRounded";

import { getSeverityColor, capitaliseFirstLetter } from "@/utilities/utilities";
import BugLabel from "@/components/common/BugLabel/BugLabel";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import BugMenu from "@/components/bugTracker/table/popovers/BugMenu/BugMenu";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { API_URLS } from "@/constants";
import { createApiRequest } from "@/services/apiService";
import { BugType } from "@/types";
import { useNotification } from "@/context/NotificationContext";
import BugStatCard from "@/components/bugAnalysis/BugStatCard/BugStatCard";
import CodeEditor from "@/components/bugAnalysis/CodeEditor/CodeEditor";
import { editor } from "monaco-editor";
import EmptyState from "@/components/common/EmptyState/EmptyState";
import ResultSection from "@/components/bugAnalysis/ResultSection/ResultSection";

export default function BugAnalysisPage({ bugId }: { bugId: string }) {
  const router = useRouter();

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null); // Bug menu anchor
  const queryClient = useQueryClient();

  const { showNotification } = useNotification();

  const queryEditorRef = useRef<editor.IStandaloneCodeEditor>(null);

  const fetchBug = () => {
    const bugData = createApiRequest<BugType>(
      `${API_URLS.bugs.getOne}/${bugId}`,
      "GET",
      showNotification
    );
    return bugData;
  };

  const { isPending: isPendingBug, data: bug } = useQuery({
    queryKey: ["getBug"],
    queryFn: fetchBug,
  });

  const [editedQueries, setEditedQueries] = useState<string>("");
  const [queryResults, setQueryResults] = useState<string[]>([]);
  const [isFormattingEnabled, setIsFormattingEnabled] =
    useState<boolean>(false);

  const handleFormatToggle = (event: React.ChangeEvent<HTMLInputElement>) => {
    setIsFormattingEnabled(event.target.checked);
  };

  useEffect(() => {
    if (bug) {
      setEditedQueries(bug.schema ?? "");
    }
  }, [bug]);

  useEffect(() => {
    if (bug && editedQueries === (bug.schema ?? "") && isFormattingEnabled) {
      formatCodeEditor();
    }
  }, [editedQueries, bug, isFormattingEnabled]);

  // Automatically formats the SQL code
  const formatCodeEditor = () => {
    if (queryEditorRef.current) {
      queryEditorRef.current.trigger(
        "editor",
        "editor.action.formatDocument",
        {}
      );
      setTimeout(() => {
        requestAnimationFrame(() => {
          queryEditorRef.current?.setScrollPosition({ scrollTop: 0 });
        });
      }, 100);
    }
  };

  // Called when the user edits the SQL initialisation code in the code editor
  const handleQueriesChange = (value?: string) => {
    const newValue = value || "";
    setEditedQueries(newValue);
  };

  // -- Modal handlers --
  const isBugMenuOpen = Boolean(anchorEl);

  const handleBugMenuOpen = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleBugMenuClose = () => {
    setAnchorEl(null);
  };

  // -- API functions --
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

  const deleteBug = (bugId: number) =>
    createApiRequest<BugType>(
      `${API_URLS.bugs.delete}/${bugId}`,
      "DELETE",
      showNotification
    );

  const runQueries = (databaseId: number) =>
    createApiRequest<string[]>(
      `${API_URLS.db.run}/${databaseId}`,
      "POST",
      showNotification,
      { queries: editedQueries }
    );

  const editBugMutation = useMutation({
    mutationFn: editBug,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["getBug"] });
      if (bug?.isActive) {
        showNotification("Bug marked as resolved!", "success");
      } else {
        showNotification("Bug marked as active!", "warning");
      }
    },
  });

  const deleteBugMutation = useMutation({
    mutationFn: deleteBug,
    onSuccess: () => {
      router.back();
    },
  });

  const executeQueryMutation = useMutation({
    mutationFn: runQueries,
    onSuccess: (queryResult) => {
      if (!queryResult) {
        return;
      }
      if (queryResult.length > 0) {
        setQueryResults(queryResult);
      } else {
        showNotification("The executed queries returned no results", "info");
      }
    },
    onError: (error) => {
      console.error("Query failed:", error.message);
    },
  });

  const handleDeleteBug = () => {
    if (bug) deleteBugMutation.mutate(bug.bugId);
  };

  const handleMarkResolved = () => {
    if (!bug) return;
    editBugMutation.mutate({
      bugId: bug.bugId,
      editedBug: {
        ...bug,
        isActive: bug.isActive ? false : true,
      },
    });
  };

  const handleResetCodeEditor = () => {
    setEditedQueries(bug?.schema ?? "");
  };

  return (
    <Container
      sx={{
        display: "flex",
        flexDirection: "column",
        "&.MuiContainer-root": { px: 0 },
        height: "100vh",
      }}
    >
      {bug && (
        <BugMenu
          allowEdit={false}
          selectedBug={bug}
          anchorEl={anchorEl}
          isOpen={isBugMenuOpen}
          handleClose={handleBugMenuClose}
          handleMarkResolved={handleMarkResolved}
          handleDeleteBug={handleDeleteBug}
        />
      )}
      <Stack mt={2} direction="row" justifyContent="space-between" px={2}>
        {/* Header section */}
        <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
          <IconButton
            aria-label="back"
            onClick={() => router.replace("/bug_tracker")}
          >
            <ArrowBackRoundedIcon />
          </IconButton>
          <Typography variant="h4">Bug #{bugId}</Typography>
          {bug?.severity && (
            <Stack direction="row" alignItems="center" gap={1}>
              <Box
                sx={{
                  width: 10,
                  height: 10,
                  borderRadius: "50%",
                  bgcolor: getSeverityColor(bug.severity),
                }}
              />
              <Typography variant="body2">
                {capitaliseFirstLetter(bug.severity.toLowerCase())}
              </Typography>
            </Stack>
          )}
          {bug?.label && <BugLabel label={bug.label} />}
          {bug && (
            <Chip
              variant="outlined"
              color={bug.isActive ? "error" : "success"}
              label={bug.isActive ? "Active" : "Resolved"}
            />
          )}
        </Stack>
        <IconButton
          onClick={(event) => {
            event.stopPropagation();
            handleBugMenuOpen(event);
          }}
          aria-label="more"
        >
          <MoreVertIcon />
        </IconButton>
      </Stack>
      {/* Bug statistics card */}
      <Box mt={2} px={2}>
        {bug && <BugStatCard bug={bug} />}
      </Box>
      {/* Code editor section */}
      {(bug?.schema ?? []).length > 0 && (
        <Stack
          direction="row"
          spacing={2}
          justifyContent={"space-between"}
          mt={2}
          px={2}
        >
          <Stack direction={"row"} spacing={1}>
            <Tooltip title="Reset queries" placement="top">
              <IconButton
                size="small"
                aria-label="refresh"
                onClick={handleResetCodeEditor}
              >
                <RefreshRoundedIcon />
              </IconButton>
            </Tooltip>
            <FormControlLabel
              control={
                <Switch
                  checked={isFormattingEnabled}
                  onChange={handleFormatToggle}
                />
              }
              label="Enable formatting"
            />
          </Stack>
          <Button
            loading={executeQueryMutation.isPending}
            size="medium"
            variant="contained"
            onClick={() => {
              if (bug) {
                executeQueryMutation.mutate(bug.test.database.databaseId);
              }
            }}
          >
            Execute
          </Button>
        </Stack>
      )}
      {isPendingBug ? (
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
      ) : (
        bug &&
        (bug.schema === "" ? (
          <EmptyState
            imagePath={"/server_error.svg"}
            title={"No queries found"}
            body={"SQLancer did not return any queries"}
          />
        ) : (
          <Box mt={2} flexGrow={1} minHeight={0} overflow={"hidden"}>
            <CodeEditor
              key={bugId}
              dbms={bug.test.database.dbms}
              code={editedQueries}
              handleChange={handleQueriesChange}
              queryEditorRef={queryEditorRef}
            />
          </Box>
        ))
      )}
      {/* Results section */}
      {queryResults.length > 0 && bug && (
        <ResultSection results={queryResults} />
      )}
    </Container>
  );
}

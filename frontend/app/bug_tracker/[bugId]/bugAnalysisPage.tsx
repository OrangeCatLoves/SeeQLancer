"use client";
import {
  Box,
  Button,
  ButtonGroup,
  Chip,
  CircularProgress,
  Container,
  IconButton,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import RefreshRoundedIcon from "@mui/icons-material/RefreshRounded";

import { getSeverityColor, capitaliseFirstLetter } from "@/utilities/utilities";
import { fakeQueryResults } from "@/data";
import BugLabel from "@/components/common/BugLabel/BugLabel";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import BugMenu from "@/components/bugTracker/table/popovers/BugMenu/BugMenu";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { API_URLS } from "@/constants";
import { createApiRequest } from "@/services/apiService";
import { BugType } from "@/types";
import { useNotification } from "@/context/NotificationContext";
import BugStatCard from "@/components/bugAnalysis/BugStatCard";
import CodeEditor from "@/components/bugAnalysis/CodeEditor";
import { editor } from "monaco-editor";
import EmptyState from "@/components/common/EmptyState/EmptyState";
import ResultSection from "@/components/bugAnalysis/ResultSection";

export default function BugAnalysisPage({ bugId }: { bugId: string }) {
  const router = useRouter();

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null); // Bug menu anchor
  const [currentCodeTab, setCurrentCodeTab] = useState<number>(0); // The current code tab
  const queryClient = useQueryClient();

  const { showNotification } = useNotification();

  const queryEditorRefs = useRef<Map<number, editor.IStandaloneCodeEditor>>(
    new Map()
  );
  const schemaEditorRef = useRef<editor.IStandaloneCodeEditor>(null);

  const fetchBug = () =>
    createApiRequest<BugType>(
      `${API_URLS.bugs.getOne}/${bugId}`,
      "GET",
      showNotification
    );

  const { isPending: isPendingBug, data: bug } = useQuery({
    queryKey: ["getBug"],
    queryFn: fetchBug,
  });

  const [editedQueries, setEditedQueries] = useState<string[]>([]);
  const [editedSchema, setEditedSchema] = useState<string>("");

  useEffect(() => {
    if (bug) {
      setEditedQueries(bug.queries ?? []);
      setEditedSchema(bug.schema ?? "");
    }
  }, [bug]);

  // Automatically formats the SQL code in all the editors
  const formatCodeEditors = () => {
    queryEditorRefs.current.forEach((editorInstance) => {
      if (editorInstance) {
        editorInstance.trigger("editor", "editor.action.formatDocument", {});
      }
    });
    if (schemaEditorRef.current) {
      schemaEditorRef.current.trigger(
        "editor",
        "editor.action.formatDocument",
        {}
      );
    }
  };

  // Called when the user edits the SQL query in the code editor
  const handleQueryChange = (value?: string, index?: number) => {
    if (index === undefined) return;
    const newValue = value || "";
    setEditedQueries((prevValues) => {
      const updatedValues = [...prevValues];
      updatedValues[index] = newValue;
      return updatedValues;
    });
  };

  // Called when the user edits the SQL initialisation code in the code editor
  const handleSchemaChange = (value?: string) => {
    const newValue = value || "";
    setEditedSchema(newValue);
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

  const handleResetCodeEditors = () => {
    setEditedQueries(bug?.queries ?? []);
    setEditedSchema(bug?.schema ?? "");
    formatCodeEditors();
  };

  return (
    <Container
      sx={{
        display: "flex",
        flexDirection: "column",
        "&.MuiContainer-root": { px: 0 },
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
      <Stack mt={2} px={2} direction="row" justifyContent="space-between">
        <ButtonGroup variant="outlined">
          <Button
            size="small"
            variant={currentCodeTab === 0 ? "contained" : "outlined"}
            onClick={() => setCurrentCodeTab(0)}
          >
            Queries
          </Button>
          <Button
            size="small"
            variant={currentCodeTab === 1 ? "contained" : "outlined"}
            onClick={() => setCurrentCodeTab(1)}
          >
            Set-up
          </Button>
        </ButtonGroup>
        <Stack direction="row" spacing={2}>
          <Tooltip title="Reset queries" placement="top">
            <IconButton
              size="small"
              aria-label="refresh"
              onClick={handleResetCodeEditors}
            >
              <RefreshRoundedIcon />
            </IconButton>
          </Tooltip>
          {(bug?.queries ?? []).length > 0 && (
            <Button size="small" variant="contained">
              Execute
            </Button>
          )}
        </Stack>
      </Stack>
      {currentCodeTab === 0 &&
        (isPendingBug ? (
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
        ) : editedQueries.length === 0 ? (
          <EmptyState
            imagePath={"/server_error.svg"}
            title={"No queries found"}
            body={"SQLancer did not return any queries"}
          />
        ) : (
          bug && (
            <Stack direction="row" mt={1} flexGrow={1}>
              {editedQueries.map((query, index) => (
                <CodeEditor
                  key={index}
                  code={query}
                  index={index}
                  dbms={bug.test.database.dbms}
                  handleChange={handleQueryChange}
                  queryEditorRefs={queryEditorRefs}
                />
              ))}
            </Stack>
          )
        ))}

      {currentCodeTab === 1 &&
        (isPendingBug ? (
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
              title={"No set-up code found"}
              body={"SQLancer did not return any DB set-up code"}
            />
          ) : (
            <Box mt={2} flexGrow={1}>
              <CodeEditor
                dbms={bug.test.database.dbms}
                code={editedSchema}
                handleChange={handleSchemaChange}
                schemaEditorRef={schemaEditorRef}
              />
            </Box>
          ))
        ))}
      {/* Results section */}
      {editedQueries.length > 0 && bug && (
        <ResultSection bug={bug} results={fakeQueryResults} />
      )}
    </Container>
  );
}

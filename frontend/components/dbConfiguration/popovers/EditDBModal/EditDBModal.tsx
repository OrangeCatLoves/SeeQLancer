import {
  Box,
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Modal,
  Select,
  SelectChangeEvent,
  Stack,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { DatabaseType, DBMS } from "@/types";
import _ from "lodash";
import { isNumber } from "@/utilities/utilities";
import { useNotification } from "@/context/NotificationContext";
import theme from "@/theme";
import HelpOutlineIcon from "@mui/icons-material/HelpOutline";

interface EditDBModalProps {
  selectedDB: DatabaseType | null;
  isOpen: boolean;
  handleClose: () => void;
  handleEditDB: (id: number, editedDB: DatabaseType) => void;
  handleCreateDB: (editedDB: DatabaseType) => void;
}

const initialData = {
  databaseId: -1,
  title: "",
  dbms: DBMS.duckdb,
  hostname: "",
  port: "",
  username: "",
  password: "",
};

const EditDBModal: React.FC<EditDBModalProps> = ({
  isOpen,
  handleClose,
  selectedDB,
  handleEditDB,
  handleCreateDB,
}) => {
  const [editedDB, setEditedDB] = useState<DatabaseType>(
    selectedDB ?? initialData
  ); // Create a copy of the original database configuration for editing
  const hasChanges = !_.isEqual(selectedDB ?? initialData, editedDB); // Check if changes were made
  const { showNotification } = useNotification();

  useEffect(() => {
    if (selectedDB) {
      setEditedDB(selectedDB);
    } else {
      setEditedDB(initialData);
    }
  }, [isOpen, selectedDB]);

  const isValidForm = editedDB.title !== "" && isNumber(editedDB.port);

  const handleSaveDB = () => {
    // validate fields first, if all ok, proceed to create or edit
    if (!isValidForm) {
      showNotification("Please rectify errors before saving", "warning");
      return;
    }
    if (!selectedDB) {
      // means user is creating a new DB config
      handleCreateDB(editedDB);
    } else {
      // means user is editing a existing DB config
      handleEditDB(selectedDB.databaseId, editedDB);
    }
  };

  const getHostnameTooltip = (dbms: DBMS): string => {
    switch (dbms) {
      case DBMS.duckdb:
        return "Enter the full file path to your DuckDB database (e.g., /path/to/mydb.duckdb). Leave blank to use in-memory database";
      case DBMS.sqlite3:
        return "Enter the full file path to your SQLite database file (e.g., /path/to/sqlite.db). Leave blank to use in-memory database";
      case DBMS.h2:
        return "Enter a file path (e.g., ./data/testdb) or use in-memory database (e.g., mem:testdb)";
      case DBMS.postgres:
        return "Enter the hostname or IP of your PostgreSQL server (e.g., localhost or 127.0.0.1)";
      default:
        return "Specify the hostname or file path depending on the selected DBMS";
    }
  };

  const getPortTooltip = (dbms: DBMS): string => {
    switch (dbms) {
      case DBMS.postgres:
        return "Enter the port number for your PostgreSQL server (default: 5432)";
      case DBMS.duckdb:
      case DBMS.sqlite3:
      case DBMS.h2:
        return "Not required for file-based or in-memory databases, leave blank";
      default:
        return "Enter the appropriate port number for the selected DBMS";
    }
  };

  const getUsernameTooltip = (dbms: DBMS): string => {
    switch (dbms) {
      case DBMS.postgres:
        return "Enter your PostgreSQL username (e.g., postgres)";
      case DBMS.duckdb:
      case DBMS.sqlite3:
      case DBMS.h2:
        return "Optional – only needed if authentication is required";
      default:
        return "Enter a username if your database requires it";
    }
  };

  const getPasswordTooltip = (dbms: DBMS): string => {
    switch (dbms) {
      case DBMS.postgres:
        return "Enter the password for your PostgreSQL user";
      case DBMS.duckdb:
      case DBMS.sqlite3:
      case DBMS.h2:
        return "Optional – only needed if your database has a password";
      default:
        return "Enter a password if your database requires it";
    }
  };

  return (
    <div>
      <Modal
        open={isOpen}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 500,
            bgcolor: "background.paper",
            p: 3,
          }}
        >
          <Typography id="modal-modal-title" variant="h6" component="h2">
            {selectedDB ? "Edit DB Config" : "Add DB Config"}
          </Typography>
          <Stack gap={2} sx={{ my: 3 }}>
            <Stack direction={"row"} alignItems={"center"} gap={1}>
              <TextField
                fullWidth
                label="Title"
                variant="outlined"
                value={editedDB.title}
                onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
                  setEditedDB({
                    ...editedDB,
                    title: event.target.value,
                  });
                }}
                error={editedDB.title === "" && hasChanges}
                helperText={
                  editedDB.title === "" && hasChanges
                    ? "DB configuration must have a title"
                    : undefined
                }
              />
              <Tooltip
                title="Enter a descriptive name for this configuration"
                arrow
              >
                <HelpOutlineIcon sx={{ color: theme.palette.text.secondary }} />
              </Tooltip>
            </Stack>
            <Stack direction={"row"} alignItems={"center"} gap={1}>
              <FormControl fullWidth>
                <InputLabel>DBMS</InputLabel>
                <Select
                  data-testid="select-dbms"
                  value={editedDB.dbms}
                  label="DBMS"
                  onChange={(event: SelectChangeEvent) => {
                    setEditedDB((prev) => {
                      return {
                        ...prev,
                        dbms: event.target.value as DBMS,
                      };
                    });
                  }}
                >
                  {Object.keys(DBMS).map((key) => (
                    <MenuItem key={key} value={DBMS[key as keyof typeof DBMS]}>
                      {key}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
              <Tooltip title="Select the DBMS you want to connect to" arrow>
                <HelpOutlineIcon sx={{ color: theme.palette.text.secondary }} />
              </Tooltip>
            </Stack>
            <Stack direction={"row"} alignItems={"center"} gap={1}>
              <TextField
                fullWidth
                label="Hostname/Filename"
                variant="outlined"
                value={editedDB.hostname ?? ""}
                onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
                  setEditedDB({
                    ...editedDB,
                    hostname: event.target.value,
                  });
                }}
              />
              <Tooltip title={getHostnameTooltip(editedDB.dbms)} arrow>
                <HelpOutlineIcon sx={{ color: theme.palette.text.secondary }} />
              </Tooltip>
            </Stack>
            <Stack direction={"row"} alignItems={"center"} gap={1}>
              <TextField
                fullWidth
                label="Port"
                variant="outlined"
                value={editedDB.port ?? ""}
                onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
                  setEditedDB({
                    ...editedDB,
                    port: event.target.value,
                  });
                }}
                error={!isNumber(editedDB.port) && hasChanges}
                helperText={
                  !isNumber(editedDB.port) && hasChanges
                    ? "DB configuration must have a numeric port number"
                    : undefined
                }
              />
              <Tooltip title={getPortTooltip(editedDB.dbms)} arrow>
                <HelpOutlineIcon sx={{ color: theme.palette.text.secondary }} />
              </Tooltip>
            </Stack>
            <Stack direction={"row"} alignItems={"center"} gap={1}>
              <TextField
                fullWidth
                label="Username"
                variant="outlined"
                value={editedDB.username ?? ""}
                onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
                  setEditedDB({
                    ...editedDB,
                    username: event.target.value,
                  });
                }}
              />
              <Tooltip title={getUsernameTooltip(editedDB.dbms)} arrow>
                <HelpOutlineIcon sx={{ color: theme.palette.text.secondary }} />
              </Tooltip>
            </Stack>
            <Stack direction={"row"} alignItems={"center"} gap={1}>
              <TextField
                fullWidth
                label="Password"
                variant="outlined"
                value={editedDB.password ?? ""}
                onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
                  setEditedDB({
                    ...editedDB,
                    password: event.target.value,
                  });
                }}
              />
              <Tooltip title={getPasswordTooltip(editedDB.dbms)} arrow>
                <HelpOutlineIcon sx={{ color: theme.palette.text.secondary }} />
              </Tooltip>
            </Stack>
          </Stack>
          <Stack direction="row" justifyContent="end">
            <Button variant="text" onClick={handleClose}>
              Cancel
            </Button>
            <Button
              disabled={!hasChanges}
              onClick={handleSaveDB}
              variant="text"
            >
              Save
            </Button>
          </Stack>
        </Box>
      </Modal>
    </div>
  );
};

export default EditDBModal;

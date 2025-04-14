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
  Typography,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { DatabaseType, DBMS } from "@/types";
import _ from "lodash";
import { isNumber } from "@/utilities/utilities";
import { useNotification } from "@/context/NotificationContext";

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

  const isValidForm =
    editedDB.title !== "" &&
    editedDB.hostname !== "" &&
    editedDB.port !== "" &&
    isNumber(editedDB.port);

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
            <TextField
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
            <TextField
              label="Hostname/Filename"
              variant="outlined"
              value={editedDB.hostname}
              onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
                setEditedDB({
                  ...editedDB,
                  hostname: event.target.value,
                });
              }}
              error={editedDB.hostname === "" && hasChanges}
              helperText={
                editedDB.hostname === "" && hasChanges
                  ? "DB configuration must have a hostname"
                  : undefined
              }
            />
            <TextField
              label="Port"
              variant="outlined"
              value={editedDB.port}
              onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
                setEditedDB({
                  ...editedDB,
                  port: event.target.value,
                });
              }}
              error={
                (editedDB.port === "" || !isNumber(editedDB.port)) && hasChanges
              }
              helperText={
                (editedDB.port === "" || !isNumber(editedDB.port)) && hasChanges
                  ? "DB configuration must have a numeric port number"
                  : undefined
              }
            />
            <TextField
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
            <TextField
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

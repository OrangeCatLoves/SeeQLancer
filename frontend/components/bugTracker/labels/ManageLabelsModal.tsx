import { generateLabelColor } from "@/utilities";
import {
  Box,
  Button,
  Collapse,
  Modal,
  Stack,
  Tab,
  Tabs,
  Typography,
} from "@mui/material";
import React, {
  Dispatch,
  SetStateAction,
  SyntheticEvent,
  useState,
} from "react";
import { TransitionGroup } from "react-transition-group";
import CreateLabel from "./CreateLabel";
import EditLabels from "./EditLabels";
import { labels } from "@/data";

interface ManageLabelsProps {
  isOpen: boolean;
  setIsOpen: Dispatch<SetStateAction<boolean>>;
}

const ManageLabelsModal: React.FC<ManageLabelsProps> = ({
  isOpen,
  setIsOpen,
}) => {
  const [tabValue, setTabValue] = useState(0);
  const randomLabelColor = generateLabelColor();
  const [label, setLabel] = useState({
    labelId: "",
    color: randomLabelColor,
    description: "",
    value: "",
  });
  const hasChanges = label.value !== "";

  const handleTabChange = (_: SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  const handleModalClose = () => {
    setIsOpen(false);
    setTabValue(0);
    setLabel({
      ...label,
      description: "",
      value: "",
    });
  };

  return (
    <div>
      <Modal
        open={isOpen}
        onClose={handleModalClose}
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
            Manage Labels
          </Typography>
          <Tabs
            sx={{ mt: 1 }}
            value={tabValue}
            onChange={handleTabChange}
            aria-label="bug bugStatus tab"
          >
            <Tab label="Create label" />
            <Tab label="Existing labels" />
          </Tabs>
          <TransitionGroup>
            {tabValue === 0 && (
              <Collapse>
                <CreateLabel label={label} setLabel={setLabel} />
              </Collapse>
            )}
            {tabValue === 1 && (
              <Collapse>
                <EditLabels labels={labels} />
              </Collapse>
            )}
          </TransitionGroup>
          <Stack direction="row" justifyContent="end">
            <Button variant="text" onClick={handleModalClose}>
              Cancel
            </Button>
            {tabValue === 0 && (
              <Button disabled={!hasChanges} variant="text">
                Save
              </Button>
            )}
          </Stack>
        </Box>
      </Modal>
    </div>
  );
};

export default ManageLabelsModal;

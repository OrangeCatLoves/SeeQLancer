import { generateLabelColor } from "@/utilities";
import {
  Box,
  Button,
  CircularProgress,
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
import { useNotification } from "@/context/NotificationContext";
import { createApiRequest } from "@/services/apiService";
import { API_URLS } from "@/constants";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { LabelType } from "@/types";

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
    labelId: -1,
    color: randomLabelColor,
    description: "",
    value: "",
  });
  const hasChanges = label.value !== "";
  const { showNotification } = useNotification();

  // API functions
  const createLabel = (newLabel: Record<string, unknown>) =>
    createApiRequest(
      API_URLS.labels.create,
      "POST",
      showNotification,
      newLabel
    );

  const fetchLabels = () =>
    createApiRequest<LabelType[]>(API_URLS.labels.get, "GET", showNotification);

  const deleteLabel = (labelId: number) =>
    createApiRequest(
      `${API_URLS.labels.delete}/${labelId}`,
      "DELETE",
      showNotification
    );

  const queryClient = useQueryClient();

  const createLabelMutation = useMutation({
    mutationFn: createLabel,
    onSuccess: () => {
      handleModalClose();
      showNotification("Label added successfully", "success");
      queryClient.invalidateQueries({ queryKey: ["getAllLabels"] });
    },
  });

  const { isPending, data: labelsData } = useQuery({
    queryKey: ["getAllLabels"],
    queryFn: fetchLabels,
  });

  const deleteLabelMutation = useMutation({
    mutationFn: deleteLabel,
    onSuccess: () => {
      showNotification("Label deleted successfully", "success");
      queryClient.invalidateQueries({ queryKey: ["getAllLabels"] });
    },
  });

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
      color: generateLabelColor(),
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
            aria-label="bug status tab"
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
                {isPending ? (
                  <Box
                    m={10}
                    sx={{
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                    }}
                  >
                    <CircularProgress />
                  </Box>
                ) : (
                  <EditLabels
                    labels={labelsData ?? []}
                    handleDeleteLabel={(labelId: number) => {
                      deleteLabelMutation.mutate(labelId);
                    }}
                  />
                )}
              </Collapse>
            )}
          </TransitionGroup>
          <Stack direction="row" justifyContent="end">
            <Button variant="text" onClick={handleModalClose}>
              Cancel
            </Button>
            {tabValue === 0 && (
              <Button
                disabled={!hasChanges}
                variant="text"
                onClick={() => createLabelMutation.mutate(label)}
              >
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

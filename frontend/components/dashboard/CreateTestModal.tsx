import { Box, Button, Modal, Stack, Typography } from "@mui/material";
import React, { Dispatch, SetStateAction, useState } from "react";
import CreateTest from "./CreateTest";
import { useNotification } from "@/context/NotificationContext";
import { createApiRequest } from "@/services/apiService";
import { API_URLS } from "@/constants";
import { useMutation, useQueryClient } from "@tanstack/react-query";

interface CreateTestModalProps {
  isOpen: boolean;
  setIsOpen: Dispatch<SetStateAction<boolean>>;
}

const CreateTestModal: React.FC<CreateTestModalProps> = ({
  isOpen,
  setIsOpen,
}) => {
  const [test, setTest] = useState({
    testName: "",
    oracle: "",
    dbms: "DuckDB",
    timeout: -1,
    numTries: 100,
    randomSeed: -1,
    numThreads: 1,
  });
  const { showNotification } = useNotification();

  const createTest = (newTest: Record<string, unknown>) =>
    createApiRequest(API_URLS.tests.create, "POST", showNotification, newTest);

  const queryClient = useQueryClient();

  const createTestMutation = useMutation({
    mutationFn: createTest,
    onSuccess: () => {
      handleModalClose();
      queryClient.invalidateQueries({ queryKey: ["getAllTests"] });
    },
  });

  const handleModalClose = () => {
    setIsOpen(false);
    setTest({
      testName: "",
      oracle: "",
      dbms: "DuckDB",
      timeout: -1,
      numTries: 100,
      randomSeed: -1,
      numThreads: 1,
    });
  };

  return (
    <div>
      <Modal
        open={isOpen}
        onClose={handleModalClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description">
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 500,
            bgcolor: "background.paper",
            p: 3,
          }}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
            Create Tests
          </Typography>
          <CreateTest test={test} setTest={setTest} />
          <Stack direction="row" justifyContent="end">
            <Button variant="text" onClick={handleModalClose}>
              Cancel
            </Button>
            <Button
              variant="text"
              onClick={() => createTestMutation.mutate(test)}>
              Save and Run
            </Button>
          </Stack>
        </Box>
      </Modal>
    </div>
  );
};

export default CreateTestModal;

import { Box, Button, Modal, Stack, Typography } from "@mui/material";
import React, { Dispatch, SetStateAction } from "react";
import CreateTest from "../CreateTest/CreateTest";
import { UseMutationResult } from "@tanstack/react-query";
import { TestType } from "@/types";

interface CreateTestModalProps {
  isOpen: boolean;
  handleModalClose: () => void;
  test: TestType;
  setTest: Dispatch<SetStateAction<TestType>>;
  createTestMutation: UseMutationResult<
    unknown,
    unknown,
    Record<string, unknown>,
    unknown
  >;
}

const CreateTestModal: React.FC<CreateTestModalProps> = ({
  isOpen,
  handleModalClose,
  test,
  setTest,
  createTestMutation,
}) => {
  const mutateTest = () => {
    createTestMutation.mutate({
      testName: test.testName,
      oracle: test.oracle,
      databaseId: test.database.databaseId,
      timeout: test.timeout === -1 ? test.timeout : test.timeout * 60, // convert minutes to seconds (SQLancer expects seconds)
      numTries: test.numTries,
      randomSeed: test.randomSeed,
      numThreads: test.numThreads,
      maxExpressionDepth: test.maxExpressionDepth,
    });
  };

  const canSubmit = test.testName !== "" && test.database.databaseId !== -1;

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
            Create Tests
          </Typography>
          <CreateTest test={test} setTest={setTest} />
          <Stack direction="row" justifyContent="end">
            <Button variant="text" onClick={handleModalClose}>
              Cancel
            </Button>
            <Button
              disabled={!canSubmit}
              variant="text"
              onClick={() => mutateTest()}
            >
              Save and Run
            </Button>
          </Stack>
        </Box>
      </Modal>
    </div>
  );
};

export default CreateTestModal;

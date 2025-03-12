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
import React, { Dispatch, SetStateAction, useState } from "react";
import CreateTest from "./CreateTest";
// import { tests } from "@/data";

interface CreateTestModalProps {
  isOpen: boolean;
  setIsOpen: Dispatch<SetStateAction<boolean>>;
}

const CreateTestModal: React.FC<CreateTestModalProps> = ({
  isOpen,
  setIsOpen,
}) => {
  const [test, setTest] = useState({
    testId: "",
    description: "",
    value: "",
  });
  const hasChanges = test.value !== "";

  const handleModalClose = () => {
    setIsOpen(false);
    setTest({
      ...test,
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
            Manage Tests
          </Typography>
          <CreateTest onSubmit={() => {}} />
          <Stack direction="row" justifyContent="end">
            <Button variant="text" onClick={handleModalClose}>
              Cancel
            </Button>
          </Stack>
        </Box>
      </Modal>
    </div>
  );
};

export default CreateTestModal;

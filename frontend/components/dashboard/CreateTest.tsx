import { Box, Button, Stack, TextField } from "@mui/material";
import React, { useState } from "react";

interface CreateTestProps {
  onSubmit: (testName: string, testDescription: string) => void;
}

const CreateTest: React.FC<CreateTestProps> = ({ onSubmit }) => {
  const [testName, setTestName] = useState("");
  const [testDescription, setTestDescription] = useState("");

  const handleSubmit = () => {
    onSubmit(testName, testDescription);
    setTestName("");
    setTestDescription("");
  };

  return (
    <Stack gap={2} sx={{ my: 3 }}>
      <TextField
        label="Test Name"
        variant="outlined"
        value={testName}
        onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
          setTestName(event.target.value);
        }}
      />
      <TextField
        label="Test Description"
        variant="outlined"
        value={testDescription}
        onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
          setTestDescription(event.target.value);
        }}
      />
      <Box>
        <Button variant="contained" color="primary" onClick={handleSubmit}>
          Create Test
        </Button>
      </Box>
    </Stack>
  );
};

export default CreateTest;

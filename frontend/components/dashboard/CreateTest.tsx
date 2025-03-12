import { TestType } from "@/types";
import {
  Stack,
  TextField,
  MenuItem,
  Select,
  InputLabel,
  FormControl,
  SelectChangeEvent,
} from "@mui/material";
import React, { Dispatch, SetStateAction } from "react";

interface CreateTestProps {
  test: TestType;
  setTest: Dispatch<SetStateAction<TestType>>;
}

const CreateTest: React.FC<CreateTestProps> = ({ test, setTest }) => {
  const handleInputChange =
    (field: keyof TestType) => (event: React.ChangeEvent<HTMLInputElement>) => {
      setTest({ ...test, [field]: event.target.value });
    };

  const handleSelectChange =
    (field: keyof TestType) => (event: SelectChangeEvent<string>) => {
      setTest({ ...test, [field]: event.target.value });
    };

  return (
    <Stack gap={2} sx={{ my: 3 }}>
      <TextField
        label="Test Name"
        variant="outlined"
        value={test.testName}
        onChange={handleInputChange("testName")}
      />
      <FormControl variant="outlined">
        <Select
          labelId="oracle-label"
          value={test.oracle}
          onChange={handleSelectChange("oracle")}
          label="Oracle">
          <MenuItem value="NOREC">NOREC</MenuItem>
        </Select>
      </FormControl>
      <FormControl variant="outlined">
        <Select
          labelId="dbms-label"
          value={test.dbms}
          onChange={handleSelectChange("dbms")}
          label="DBMS">
          <MenuItem value="DuckDB">DuckDB</MenuItem>
          {/* Add more options as needed */}
        </Select>
      </FormControl>
      <TextField
        label="Timeout"
        variant="outlined"
        type="number"
        value={test.timeout}
        onChange={handleInputChange("timeout")}
      />
      <TextField
        label="Number of Tries"
        variant="outlined"
        type="number"
        value={test.numTries}
        onChange={handleInputChange("numTries")}
      />
      <TextField
        label="Random Seed"
        variant="outlined"
        type="number"
        value={test.randomSeed}
        onChange={handleInputChange("randomSeed")}
      />
      <FormControl variant="outlined">
        <Select
          labelId="numThreads-label"
          value={test.numThreads.toString()}
          onChange={handleSelectChange("numThreads")}
          label="Number of Threads">
          <MenuItem value={1}>1</MenuItem>
          <MenuItem value={4}>4</MenuItem>
          <MenuItem value={8}>8</MenuItem>
          <MenuItem value={16}>16</MenuItem>
          <MenuItem value={32}>32</MenuItem>
        </Select>
      </FormControl>
    </Stack>
  );
};

export default CreateTest;

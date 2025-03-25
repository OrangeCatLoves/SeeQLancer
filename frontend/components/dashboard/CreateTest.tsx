import { API_URLS, DMBS_ORACLE_MAP } from "@/constants";
import { useNotification } from "@/context/NotificationContext";
import { createApiRequest } from "@/services/apiService";
import { DatabaseType, TestType } from "@/types";
import {
  Stack,
  TextField,
  MenuItem,
  Select,
  InputLabel,
  FormControl,
  SelectChangeEvent,
} from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import React, { Dispatch, SetStateAction, useEffect } from "react";

// API functions

interface CreateTestProps {
  test: TestType;
  setTest: Dispatch<SetStateAction<TestType>>;
}

const CreateTest: React.FC<CreateTestProps> = ({ test, setTest }) => {
  const { showNotification } = useNotification();
  const fetchDBConfigs = () =>
    createApiRequest<DatabaseType[]>(API_URLS.db.get, "GET", showNotification);
  const defaultDBMS = "duckdb";
  // For getting DBMS options
  const { data: dbConfigs, isLoading: isLoadingDBConfigs } = useQuery({
    queryKey: ["getAllDBConfigs"],
    queryFn: fetchDBConfigs,
  });

  const dbmsOptions = dbConfigs
    ? Array.from(new Set([...dbConfigs.map((db: any) => db.dbms), defaultDBMS]))
    : [defaultDBMS];

  const getOracleOptions = (dbms: string): string[] => {
    const key = Object.keys(DMBS_ORACLE_MAP).find(
      (k) => k.toLowerCase() === dbms.toLowerCase()
    ) as keyof typeof DMBS_ORACLE_MAP | undefined;
    return key ? DMBS_ORACLE_MAP[key] : [];
  };

  const handleInputChange =
    (field: keyof TestType) => (event: React.ChangeEvent<HTMLInputElement>) => {
      setTest({ ...test, [field]: event.target.value });
    };

  const handleSelectChange =
    (field: keyof TestType) => (event: SelectChangeEvent<string>) => {
      setTest({ ...test, [field]: event.target.value });
    };

  // For selecting dbms
  const handleDBMSChange = (event: SelectChangeEvent<string>) => {
    const newDBMS = event.target.value;
    const options = getOracleOptions(newDBMS);
    setTest({ ...test, dbms: newDBMS, oracle: options[0] || "" });
  };

  useEffect(() => {
    if (!test.dbms) {
      const options = getOracleOptions(defaultDBMS);
      setTest({ ...test, dbms: defaultDBMS, oracle: options[0] || "" });
    }
  }, [test, setTest]);

  const oracleOptions = test.dbms ? getOracleOptions(test.dbms) : [];

  return (
    <Stack gap={2} sx={{ my: 3 }}>
      <TextField
        label="Test Name"
        variant="outlined"
        value={test.testName}
        onChange={handleInputChange("testName")}
      />
      <FormControl variant="outlined">
        <InputLabel id="oracle-label">Select oracle</InputLabel>
        <Select
          labelId="oracle-label"
          value={test.oracle}
          onChange={handleSelectChange("oracle")}
          label="Select oracle"
        >
          {/* Changed so that oracles are shown based on selected dbms */}
          {oracleOptions.length > 0 ? (
            oracleOptions.map((oracleOption) => (
              <MenuItem key={oracleOption} value={oracleOption}>
                {oracleOption}
              </MenuItem>
            ))
          ) : (
            <MenuItem value="">No oracles available</MenuItem>
          )}
        </Select>
      </FormControl>
      <FormControl variant="outlined">
        <InputLabel id="dbms-label">Select DBMS</InputLabel>
        <Select
          labelId="dbms-label"
          value={test.dbms}
          onChange={handleDBMSChange}
          label="Select DBMS"
        >
          {/* DBMS options shown based on what is fetched */}
          {dbmsOptions.map((option) => (
            <MenuItem key={option} value={option}>
              {option}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
      <FormControl variant="outlined">
        <InputLabel id="timeout-label">Set timeout</InputLabel>
        <Select
          labelId="timeout-label"
          value={test.timeout.toString()}
          onChange={handleSelectChange("timeout")}
          label="Set timeout"
        >
          <MenuItem value={-1}>-1</MenuItem>
          <MenuItem value={1}>1</MenuItem>
          <MenuItem value={5}>5</MenuItem>
          <MenuItem value={10}>10</MenuItem>
        </Select>
      </FormControl>
      <FormControl variant="outlined">
        <InputLabel id="numTries-label">Number of tries</InputLabel>
        <Select
          labelId="numTries-label"
          value={test.numTries.toString()}
          onChange={handleSelectChange("numTries")}
          label="Number of tries"
        >
          <MenuItem value={50}>50</MenuItem>
          <MenuItem value={100}>100</MenuItem>
          <MenuItem value={150}>150</MenuItem>
          <MenuItem value={200}>200</MenuItem>
        </Select>
      </FormControl>
      <TextField
        label="Random seed"
        variant="outlined"
        type="number"
        value={test.randomSeed}
        onChange={handleInputChange("randomSeed")}
      />
      <FormControl variant="outlined">
        <InputLabel id="numThreads-label">Number of threads</InputLabel>
        <Select
          labelId="numThreads-label"
          value={test.numThreads.toString()}
          onChange={handleSelectChange("numThreads")}
          label="Number of Threads"
        >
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

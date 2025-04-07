import { defaultDatabases } from "@/app/dashboard/page";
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
  Typography,
  useTheme,
  Tooltip,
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

  // For getting DBMS options
  const { data: dbConfigs } = useQuery({
    queryKey: ["getAllDBConfigs"],
    queryFn: fetchDBConfigs,
  });

  const dbmsOptions = [
    ...defaultDatabases,
    ...(dbConfigs?.filter(
      (dbConfig) =>
        dbConfig.title !== "Default DuckDB" &&
        dbConfig.title !== "Default SQLite"
    ) ?? []),
  ];

  const theme = useTheme();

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
    const selectedId = event.target.value;
    const selectedDB = dbmsOptions.find(
      (db) => db.databaseId.toString() === selectedId
    );
    if (!selectedDB) {
      return;
    }
    const options = getOracleOptions(selectedDB.dbms);
    setTest({
      ...test,
      database: selectedDB,
      oracle: options[0] || "",
    });
  };

  useEffect(() => {
    if (!test.database) {
      const options = getOracleOptions(defaultDatabases[0].dbms);
      setTest({
        ...test,
        database: defaultDatabases[0],
        oracle: options[0] || "",
      });
    }
  }, [test, setTest]);

  const oracleOptions = test.database
    ? getOracleOptions(test.database.dbms)
    : [];

  return (
    <Stack gap={2} sx={{ my: 3 }}>
      <TextField
        label="Test Name"
        variant="outlined"
        value={test.testName}
        onChange={handleInputChange("testName")}
      />
      <FormControl variant="outlined">
        <Tooltip
          title="Select the database management system to be used for testing"
          arrow>
          <InputLabel id="dbms-label">Select DBMS</InputLabel>
        </Tooltip>
        <Select
          labelId="dbms-label"
          value={test.database.databaseId.toString()}
          onChange={handleDBMSChange}
          label="Select DBMS">
          {/* DBMS options shown based on what is fetched */}
          {dbmsOptions.map((option) => (
            <MenuItem
              key={option.databaseId}
              value={option.databaseId.toString()}>
              <Stack>
                {option.title}
                <Typography
                  color={theme.palette.text.secondary}
                  variant="subtitle1">
                  {option.dbms}
                </Typography>
              </Stack>
            </MenuItem>
          ))}
        </Select>
      </FormControl>
      <FormControl variant="outlined">
        <Tooltip title="Select the oracle to be used for testing" arrow>
          <InputLabel id="oracle-label">Select oracle</InputLabel>
        </Tooltip>
        <Select
          labelId="oracle-label"
          value={test.oracle}
          onChange={handleSelectChange("oracle")}
          label="Select oracle">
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
        <Tooltip
          title="Specifies the maximum time in minutes to run the test"
          arrow>
          <InputLabel id="timeout-label">Set timeout</InputLabel>
        </Tooltip>
        <Select
          labelId="timeout-label"
          value={test.timeout.toString()}
          onChange={handleSelectChange("timeout")}
          label="Set timeout">
          <MenuItem value={-1}>Unlimited</MenuItem>
          <MenuItem value={1}>1m</MenuItem>
          <MenuItem value={5}>5m</MenuItem>
          <MenuItem value={10}>10m</MenuItem>
        </Select>
      </FormControl>
      <FormControl variant="outlined">
        <Tooltip
          title="Specifies after how many found errors to stop testing"
          arrow>
          <InputLabel id="numRuns-label">Number of tries</InputLabel>
        </Tooltip>
        <Select
          labelId="numTries-label"
          value={test.numTries.toString()}
          onChange={handleSelectChange("numTries")}
          label="Number of tries">
          <MenuItem value={10}>10</MenuItem>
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
        <Tooltip
          title="How many threads should run concurrently to test separate databases"
          arrow>
          <InputLabel id="numThreads-label">Number of threads</InputLabel>
        </Tooltip>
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
      <FormControl variant="outlined">
        <Tooltip
          title="Specifies the maximum depth of randomly-generated expressions"
          arrow>
          <InputLabel id="maxExpressionDepth-label">
            Max Expression Depth
          </InputLabel>
        </Tooltip>
        <Select
          labelId="maxExpressionDepth-label"
          value={test.maxExpressionDepth.toString()}
          onChange={handleSelectChange("maxExpressionDepth")}
          label="Max Expression Depth">
          <MenuItem value={3}>3</MenuItem>
          <MenuItem value={4}>4</MenuItem>
          <MenuItem value={5}>5</MenuItem>
        </Select>
      </FormControl>
    </Stack>
  );
};

export default CreateTest;

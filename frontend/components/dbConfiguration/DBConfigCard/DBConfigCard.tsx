import { Box, IconButton, Stack, Typography, useTheme } from "@mui/material";
import React, { Dispatch, SetStateAction } from "react";
import { DatabaseType } from "@/types";
import MoreVertIcon from "@mui/icons-material/MoreVert";
interface DBConfigCardProps {
  database: DatabaseType;
  handleDBMenuOpen: (event: React.MouseEvent<HTMLButtonElement>) => void;
  setSelectedDB: Dispatch<SetStateAction<DatabaseType | null>>;
}

const DBConfigCard: React.FC<DBConfigCardProps> = ({
  handleDBMenuOpen,
  database,
  setSelectedDB,
}) => {
  const theme = useTheme();
  return (
    <Box p={2} sx={{ border: 1, borderRadius: "8px", borderColor: "grey.300" }}>
      <Stack
        direction="row"
        spacing={2}
        sx={{
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Typography variant="h6">{database.title}</Typography>
        <IconButton
          onClick={(event) => {
            setSelectedDB(database);
            handleDBMenuOpen(event);
          }}
          aria-label="more"
        >
          <MoreVertIcon />
        </IconButton>
      </Stack>
      <Stack direction="row" mt={1} spacing={3}>
        <Stack flexBasis={"100px"} minWidth={0}>
          <Typography variant="button" color={theme.palette.text.secondary}>
            dbms
          </Typography>
          <Typography sx={{ textOverflow: "ellipsis", overflow: "hidden" }}>
            {database.dbms}
          </Typography>
        </Stack>
        <Stack flexBasis={"100px"} minWidth={0}>
          <Typography variant="button" color={theme.palette.text.secondary}>
            host
          </Typography>
          {database.hostname ? (
            <Typography
              whiteSpace="nowrap"
              textOverflow="ellipsis"
              overflow="hidden"
            >
              {database.hostname}
            </Typography>
          ) : (
            "-"
          )}
        </Stack>
        <Stack flexBasis={"100px"} minWidth={0}>
          <Typography variant="button" color={theme.palette.text.secondary}>
            port
          </Typography>
          {database.port ? <Typography>{database.port}</Typography> : "-"}
        </Stack>
      </Stack>
    </Box>
  );
};

export default DBConfigCard;

"use client";
import PageHeader from "@/components/header/PageHeader";
import {
  Box,
  CircularProgress,
  Container,
  Pagination,
  Stack,
} from "@mui/material";
import DBConfigCard from "@/components/dbConfiguration/DBConfigCard/DBConfigCard";
import { useState } from "react";
import DBMenu from "@/components/dbConfiguration/popovers/DBMenu/DBMenu";
import EditDBModal from "@/components/dbConfiguration/popovers/EditDBModal/EditDBModal";
import { DatabaseType } from "@/types";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createApiRequest } from "@/services/apiService";
import { useNotification } from "@/context/NotificationContext";
import { API_URLS } from "@/constants";
import EmptyState from "@/components/common/EmptyState/EmptyState";

export default function DBConfiguration() {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null); // DB menu anchor
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const { showNotification } = useNotification();
  const [selectedDB, setSelectedDB] = useState<DatabaseType | null>(null);
  const queryClient = useQueryClient();

  // -- API functions --
  const fetchDBConfigs = () =>
    createApiRequest<DatabaseType[]>(API_URLS.db.get, "GET", showNotification);

  const createDBConfig = (newDBConfig: DatabaseType) =>
    createApiRequest<DatabaseType>(
      API_URLS.db.create,
      "POST",
      showNotification,
      newDBConfig as unknown as Record<string, unknown>
    );

  const editDBConfig = ({
    dbConfigId,
    editedDbConfig,
  }: {
    dbConfigId: number;
    editedDbConfig: DatabaseType;
  }) =>
    createApiRequest<DatabaseType>(
      `${API_URLS.db.edit}/${dbConfigId}`,
      "PUT",
      showNotification,
      editedDbConfig as unknown as Record<string, unknown>
    );

  const deleteDBConfig = (dbConfigId: number) =>
    createApiRequest<DatabaseType>(
      `${API_URLS.db.delete}/${dbConfigId}`,
      "DELETE",
      showNotification
    );

  // -- React Query --
  const { isPending: isPendingDBConfigs, data: dbConfigsData } = useQuery({
    queryKey: ["getAllDBConfigs"],
    queryFn: fetchDBConfigs,
  });

  // Filter out the default databases
  const filteredDbConfigsData = (dbConfigsData ?? []).filter(
    (dbConfig) =>
      dbConfig.title !== "Default DuckDB" &&
      dbConfig.title !== "Default SQLite" &&
      dbConfig.title !== "Default H2"
  );

  const editDBConfigMutation = useMutation({
    mutationFn: editDBConfig,
    onSuccess: () => {
      setIsEditModalOpen(false);
      queryClient.invalidateQueries({ queryKey: ["getAllDBConfigs"] });
    },
  });

  const deleteDBConfigMutation = useMutation({
    mutationFn: deleteDBConfig,
    onSuccess: () => {
      handleDBMenuClose();
      queryClient.invalidateQueries({ queryKey: ["getAllDBConfigs"] });
    },
  });

  const createDBConfigMutation = useMutation({
    mutationFn: createDBConfig,
    onSuccess: () => {
      setIsEditModalOpen(false);
      queryClient.invalidateQueries({ queryKey: ["getAllDBConfigs"] });
    },
  });

  // -- API handlers --
  const handleCreateDB = (editedDB: DatabaseType) => {
    createDBConfigMutation.mutate(editedDB);
  };

  const handleEditDB = (id: number, editedDB: DatabaseType) => {
    editDBConfigMutation.mutate({ dbConfigId: id, editedDbConfig: editedDB });
  };

  const handleDeleteDB = (id: number) => {
    deleteDBConfigMutation.mutate(id);
  };

  // -- Modal handlers --
  const isDBMenuOpen = Boolean(anchorEl);

  const handleDBMenuOpen = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleDBMenuClose = () => {
    setAnchorEl(null);
  };

  const handleEditModalOpen = () => {
    setIsEditModalOpen(true);
    setAnchorEl(null);
  };

  // -- Pagination --
  const itemsPerPage = 4;
  const [currentPage, setCurrentPage] = useState(1);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentPageDatabases = filteredDbConfigsData.slice(
    startIndex,
    endIndex
  );
  const pageCount = Math.ceil(
    (filteredDbConfigsData ?? []).length / itemsPerPage
  );
  const handleChange = (_: React.ChangeEvent<unknown>, value: number) => {
    setCurrentPage(value);
  };

  return (
    <Container
      sx={{
        display: "flex",
        flexDirection: "column",
      }}
    >
      <DBMenu
        anchorEl={anchorEl}
        isOpen={isDBMenuOpen}
        handleClose={handleDBMenuClose}
        handleEditModalOpen={handleEditModalOpen}
        handleDeleteDB={() => {
          if (selectedDB) handleDeleteDB(selectedDB.databaseId);
        }}
      />
      <EditDBModal
        selectedDB={selectedDB}
        isOpen={isEditModalOpen}
        handleClose={() => setIsEditModalOpen(false)}
        handleEditDB={handleEditDB}
        handleCreateDB={handleCreateDB}
      />
      <PageHeader
        title="DB Configuration"
        buttonName="Add DB Config"
        onButtonClick={() => {
          setSelectedDB(null);
          handleEditModalOpen();
        }}
      />
      {isPendingDBConfigs ? (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            flex: 1,
          }}
        >
          <CircularProgress />
        </Box>
      ) : filteredDbConfigsData?.length === 0 ? (
        <EmptyState
          imagePath={"no_data.svg"}
          title={"No databases yet"}
          body={"Add a new database configuration"}
        />
      ) : (
        <Stack spacing={2} mt={2}>
          {currentPageDatabases.map((database) => (
            <DBConfigCard
              key={database.databaseId}
              database={database}
              handleDBMenuOpen={handleDBMenuOpen}
              setSelectedDB={setSelectedDB}
            />
          ))}
        </Stack>
      )}
      <Pagination
        sx={{ my: 3, mx: "auto", marginTop: "auto" }}
        count={pageCount}
        page={currentPage}
        onChange={handleChange}
        showFirstButton
        showLastButton
      />
    </Container>
  );
}

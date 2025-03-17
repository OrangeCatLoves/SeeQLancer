"use client";
import PageHeader from "@/components/header/PageHeader";
import { Container, Pagination, Stack } from "@mui/material";
import { localDatabases } from "@/data";
import DBConfigCard from "@/components/dbConfiguration/DBConfigCard";
import { useState } from "react";
import DBMenu from "@/components/dbConfiguration/popovers/DBMenu";
import EditDBModal from "@/components/dbConfiguration/popovers/EditDBModal";
import { DatabaseType } from "@/types";

export default function DBConfiguration() {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null); // DB menu anchor
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);
  const handleChange = (_: React.ChangeEvent<unknown>, value: number) => {
    setCurrentPage(value);
  };

  const [selectedDB, setSelectedDB] = useState<DatabaseType | null>(null);

  const itemsPerPage = 4;
  const pageCount = Math.ceil(localDatabases.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentPageDatabases = localDatabases.slice(startIndex, endIndex);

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
        handleDeleteDB={() => {}}
      />
      <EditDBModal
        key={selectedDB ? selectedDB.id : "new"}
        selectedDB={selectedDB}
        isOpen={isEditModalOpen}
        handleClose={() => setIsEditModalOpen(false)}
        handleEditDB={() => {}}
        handleCreateDB={() => {}}
      />
      <PageHeader
        title="DB Configuration"
        buttonName="Add DB Config"
        onButtonClick={() => {
          setSelectedDB(null);
          handleEditModalOpen();
        }}
      />
      <Stack spacing={2} mt={2}>
        {currentPageDatabases.map((database) => (
          <DBConfigCard
            key={database.id}
            database={database}
            handleDBMenuOpen={handleDBMenuOpen}
            setSelectedDB={setSelectedDB}
          />
        ))}
      </Stack>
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

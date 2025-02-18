"use client";
import PageHeader from "@/components/header/PageHeader";
import { Container } from "@mui/material";

export default function Dashboard() {
  return (
    <Container>
      <PageHeader
        title="Dashboard"
        buttonName="Create Test"
        hasButton={true}
        onButtonClick={() => {}}
      />
    </Container>
  );
}

"use client";

import { Button, Container, Stack, Typography, useTheme } from "@mui/material";

export default function PageHeader({
  title,
  buttonName,
  onButtonClick,
  hasButton = true,
}: {
  title: string;
  buttonName?: string;
  onButtonClick?: () => void;
  hasButton?: boolean;
}) {
  const theme = useTheme();

  return (
    <Container sx={{ mt: theme.spacing(5) }}>
      <Stack
        direction="row"
        spacing={0}
        sx={{
          justifyContent: "space-between",
          alignItems: "center",
          mt: theme.spacing(5),
          w: "100%",
        }}
    >
        <Typography variant="h4">{title}</Typography>
        {hasButton && buttonName && onButtonClick && (
          <Button variant="contained" onClick={onButtonClick}>
            {buttonName}
          </Button>
        )}
      </Stack>
    </Container>
  );
}

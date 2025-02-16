"use client";
import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  typography: {
    fontFamily: "var(--font-roboto)",
  },
  palette: {
    primary: {
      main: "#002ab3",
      light: "#001d7d",
      dark: "#3354c2",
    },
  },
});

export default theme;

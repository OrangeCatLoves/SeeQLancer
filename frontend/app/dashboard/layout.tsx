import { Box } from "@mui/material";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <Box sx={{ ml: 3 }}>{children}</Box>;
}

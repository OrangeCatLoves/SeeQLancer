"use client";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v15-appRouter";
import { Poppins, Roboto } from "next/font/google";
import { ThemeProvider } from "@mui/material/styles";
import theme from "../theme";
import { CssBaseline, Stack } from "@mui/material";

import SideNav from "@/components/navigation/SideNav/SideNav";
import { NotificationProvider } from "@/context/NotificationContext";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const roboto = Roboto({
  weight: ["300", "400", "500", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-roboto",
});

const poppins = Poppins({
  weight: ["700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-poppins",
});

export default function RootLayout(
  props: Readonly<{
    children: React.ReactNode;
  }>
) {
  const queryClient = new QueryClient();

  const { children } = props;
  return (
    <html lang="en">
      <body className={`${roboto.variable} ${poppins.variable}`}>
        <AppRouterCacheProvider options={{ enableCssLayer: true }}>
          <QueryClientProvider client={queryClient}>
            <ThemeProvider theme={theme}>
              {/* CssBaseline kickstart an elegant, consistent, and simple baseline to build upon. */}
              <CssBaseline />
              <NotificationProvider>
                <Stack direction="row">
                  <SideNav />
                  {children}
                </Stack>
              </NotificationProvider>
            </ThemeProvider>
          </QueryClientProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}

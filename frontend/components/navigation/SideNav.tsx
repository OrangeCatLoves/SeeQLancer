import { Box, Drawer, List, Typography, useTheme } from "@mui/material";

import { navigationLinks } from "@/data";
import SideNavItem from "./SideNavItem";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const SideNav: React.FC = () => {
  const theme = useTheme();
  const pathname = usePathname();
  const drawerWidth = 270;

  const currentNav = navigationLinks.filter((link) =>
    pathname.includes(link.path)
  );
  const [activeTab, setActiveTab] = useState<number>(
    currentNav.length > 0 ? currentNav[0].id : 0
  );

  useEffect(() => {
    // ensure the correct tab is selected on route change
    const currentNav = navigationLinks.find((link) =>
      pathname.startsWith(link.path)
    );
    if (currentNav) {
      setActiveTab(currentNav.id);
    }
  }, [pathname]);

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        [`& .MuiDrawer-paper`]: {
          width: drawerWidth,
          bgcolor: "#000C42",
          position: "static",
          minHeight: "100vh",
        },
      }}
    >
      <Box>
        <List>
          <Typography
            variant="h5"
            sx={{
              fontFamily: "var(--font-poppins)",
              fontWeight: 700,
              color: "white",
              textAlign: "left",
              my: theme.spacing(5),
              mx: theme.spacing(2),
              letterSpacing: "1px",
            }}
          >
            SQLancer
          </Typography>
          {navigationLinks.map((link) => (
            <SideNavItem
              setActiveTab={setActiveTab}
              key={link.id}
              navItem={link}
              currentTabId={activeTab}
            />
          ))}
        </List>
      </Box>
    </Drawer>
  );
};

export default SideNav;

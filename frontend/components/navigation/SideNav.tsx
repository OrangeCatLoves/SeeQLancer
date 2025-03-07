import { Box, Drawer, List, Typography, useTheme } from "@mui/material";

import { navigationLinks } from "@/data";
import SideNavItem from "./SideNavItem";
import { useState } from "react";

const SideNav: React.FC = () => {
  const theme = useTheme();
  const drawerWidth = 256;

  const [activeTabId, setActiveTabId] = useState(0);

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
          height: "100vh",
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
              key={link.id}
              navItem={link}
              setTabId={setActiveTabId}
              currentTabId={activeTabId}
            />
          ))}
        </List>
      </Box>
    </Drawer>
  );
};

export default SideNav;

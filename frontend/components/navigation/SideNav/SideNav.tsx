import { Box, Drawer, List } from "@mui/material";

import { navigationLinks } from "@/data";
import SideNavItem from "../SideNavItem/SideNavItem";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Image from "next/image";

const SideNav: React.FC = () => {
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
      }}>
      <Box>
        <List>
          <Box my={4}>
            <Image
              src={"/sqlancer_logo.svg"}
              alt="sqlancer_logo"
              width={200}
              height={50}
            />
          </Box>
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

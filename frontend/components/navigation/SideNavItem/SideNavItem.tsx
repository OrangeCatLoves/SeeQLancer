import { NavLink } from "@/types";
import { indigo } from "@mui/material/colors";
import {
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  useTheme,
} from "@mui/material";
import { useRouter } from "next/navigation";
import { Dispatch, SetStateAction } from "react";

interface SideNavItemProps {
  currentTabId: number;
  navItem: NavLink;
  setActiveTab: Dispatch<SetStateAction<number>>;
}

const SideNavItem: React.FC<SideNavItemProps> = ({
  navItem,
  currentTabId,
  setActiveTab,
}) => {
  const isSelected = currentTabId === navItem.id;
  const router = useRouter();
  const theme = useTheme();
  const { icon: Icon } = navItem;
  return (
    <ListItem>
      <ListItemButton
        onClick={() => {
          router.push(navItem.path);
          setActiveTab(navItem.id);
        }}
        sx={{
          borderRadius: "6px",
          color: isSelected ? "white" : indigo[200],
          backgroundColor: isSelected
            ? theme.palette.primary.main
            : "transparent",
          "&:hover": {
            backgroundColor: !isSelected
              ? "rgba(255, 255, 255, 0.1)"
              : theme.palette.primary.main,
            color: "white",
          },
        }}
      >
        <ListItemIcon>
          <Icon sx={{ color: isSelected ? "white" : indigo[200] }} />
        </ListItemIcon>
        <ListItemText
          primary={
            <Typography sx={{ fontWeight: 500 }}>{navItem.label}</Typography>
          }
        />
      </ListItemButton>
    </ListItem>
  );
};

export default SideNavItem;

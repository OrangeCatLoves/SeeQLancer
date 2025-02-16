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
  setTabId: Dispatch<SetStateAction<number>>;
  currentTabId: number;
  navItem: NavLink;
}

const SideNavItem: React.FC<SideNavItemProps> = ({
  navItem,
  setTabId,
  currentTabId,
}) => {
  const isSelected = currentTabId === navItem.id;
  const router = useRouter();
  const theme = useTheme();
  const { icon: Icon } = navItem;
  return (
    <ListItem>
      <ListItemButton
        onClick={() => {
          setTabId(navItem.id);
          router.push(navItem.path);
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

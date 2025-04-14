import { DBMS, NavLink, SqlFormatterDialect } from "./types";

import SpaceDashboardIcon from "@mui/icons-material/SpaceDashboard";
import AdbIcon from "@mui/icons-material/Adb";
import SettingsIcon from "@mui/icons-material/Settings";

export const navigationLinks: NavLink[] = [
  {
    icon: SpaceDashboardIcon,
    label: "Dashboard",
    path: "/dashboard",
    id: 0,
  },
  {
    icon: AdbIcon,
    label: "Bug Tracker",
    path: "/bug_tracker",
    id: 1,
  },
  {
    icon: SettingsIcon,
    label: "DB Configuration",
    path: "/db_configuration",
    id: 2,
  },
];

export const dbmsToDialectMap: Partial<Record<DBMS, SqlFormatterDialect>> = {
  duckdb: "postgresql",
  h2: "sql",
  postgres: "postgresql",
  sqlite3: "sqlite",
};

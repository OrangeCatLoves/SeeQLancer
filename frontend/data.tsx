import { DatabaseType, DBMS, NavLink } from "./types";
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

export const localDatabases: DatabaseType[] = [
  {
    id: 1,
    title: "MySQL 1",
    dbms: DBMS.sqlite3,
    hostname: "localhost",
    port: "5432",
  },
  {
    id: 2,
    title: "MySQL 2",
    dbms: DBMS.postgres,
    hostname: "localhost",
    port: "5432",
  },
  {
    id: 3,
    title: "MySQL 3",
    dbms: DBMS.postgres,
    hostname: "localhost",
    port: "5432",
  },
  {
    id: 4,
    title: "MySQL 4",
    dbms: DBMS.presto,
    hostname: "localhost",
    port: "5432",
  },
  {
    id: 5,
    title: "MySQL 5",
    dbms: DBMS.cockroachdb,
    hostname: "localhost",
    port: "5432",
  },
  {
    id: 6,
    title: "MySQL 6",
    dbms: DBMS.cockroachdb,
    hostname: "localhost",
    port: "5432",
  },
];

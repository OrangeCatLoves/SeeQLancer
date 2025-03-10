import { BugType, LabelType, NavLink, SEVERITY } from "./types";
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
export const bugData: BugType[] = [
  {
    bugId: "1204901",
    testId: "T1A2B3",
    isActive: true,
    label: {
      labelId: "1",
      value: "Mismatch",
      description: "Inconsistent results observed when comparing query plans",
      color: "#206DAF",
    },
    severity: SEVERITY.CRITICAL,
  },
  {
    bugId: "1204902",
    testId: "T2A3B4",
    isActive: true,
    label: {
      labelId: "5",
      value: "Indexing bug",
      description: "Unexpected query plan ignoring existing index",
      color: "#1AABC5",
    },
    severity: null,
  },
  {
    bugId: "1204903",
    bugTitle: "Bug with a title",
    testId: "T3A4B5",
    isActive: true,
    label: {
      labelId: "2",
      value: "Logic inconsistency",
      description: "Wrong row count returned under multi-join scenarios",
      color: "#DF4B41",
    },
    severity: null,
  },
  {
    bugId: "1204904",
    testId: "T4A5B6",
    testTitle: "test with a title",
    isActive: false,
    label: {
      labelId: "3",
      value: "unexpected null",
      description: "NULL appears in columns defined as NOT NULL",
      color: "#48C389",
    },
    severity: SEVERITY.HIGH,
  },
  {
    bugId: "1204905",
    testId: "T5A6B7",
    isActive: true,
    label: {
      labelId: "4",
      value: "Agg error",
      description: "SUM function yields different results on repeated runs",
      color: "#CB3945",
    },
    severity: null,
  },
  {
    bugId: "1204906",
    testId: "T6A7B8",
    isActive: true,
    label: null,
    severity: SEVERITY.MEDIUM,
  },
  {
    bugId: "1204907",
    testId: "T7A8B9",
    isActive: true,
    label: {
      labelId: "1",
      value: "mismatch",
      description: "Discrepancy in row set count after join reordering",
      color: "#206DAF",
    },
    severity: SEVERITY.CRITICAL,
  },
  {
    bugId: "1204908",
    testId: "T8A9B0",
    isActive: false,
    label: {
      labelId: "5",
      value: "indexing bug",
      description: "Partial index not applied under certain filter conditions",
      color: "#1AABC5",
    },
    severity: SEVERITY.MEDIUM,
  },
  {
    bugId: "1204909",
    testId: "X1Y2Z3",
    isActive: true,
    label: {
      labelId: "2",
      value: "logic inconsistency",
      description: "Subquery miscalculates row counts after distinct usage",
      color: "#DF4B41",
    },
    severity: SEVERITY.LOW,
  },
  {
    bugId: "1204910",
    testId: "X2Y3Z4",
    isActive: false,
    label: {
      labelId: "4",
      value: "agg error",
      description: "Aggregations differ for GROUP BY vs window functions",
      color: "#CB3945",
    },
    severity: SEVERITY.HIGH,
  },
  {
    bugId: "1204911",
    testId: "A1B2C3",
    isActive: true,
    label: null,
    severity: SEVERITY.CRITICAL,
  },
  {
    bugId: "1204912",
    testId: "B1C2D3",
    testTitle: "test with a title",
    isActive: true,
    label: {
      labelId: "3",
      value: "unexpected null",
      description: "Query returns NULL where there should be default values",
      color: "#48C389",
    },
    severity: SEVERITY.MEDIUM,
  },
  {
    bugId: "1204913",
    testId: "C1D2E3",
    isActive: true,
    label: {
      labelId: "1",
      value: "mismatch",
      description: "Plan-based results differ after adding subquery filters",
      color: "#206DAF",
    },
    severity: SEVERITY.LOW,
  },
  {
    bugId: "1204914",
    testId: "C2D3E4",
    isActive: true,
    label: null,
    severity: SEVERITY.HIGH,
  },
  {
    bugId: "1204915",
    testId: "C3D4E5",
    isActive: true,
    label: {
      labelId: "5",
      value: "indexing bug",
      description: "Incorrect usage of composite index on multiple columns",
      color: "#1AABC5",
    },
    severity: SEVERITY.CRITICAL,
  },
  {
    bugId: "1204916",
    testId: "C4D5E6",
    isActive: false,
    label: {
      labelId: "2",
      value: "logic inconsistency",
      description: "Contradictory constraints produce incomplete result sets",
      color: "#DF4B41",
    },
    severity: SEVERITY.MEDIUM,
  },
  {
    bugId: "1204917",
    testId: "C5D6E7",
    isActive: true,
    label: {
      labelId: "3",
      value: "unexpected null",
      description: "Aggregated column includes NULL in final total",
      color: "#48C389",
    },
    severity: SEVERITY.LOW,
  },
  {
    bugId: "1204918",
    testId: "C6D7E8",
    isActive: true,
    label: {
      labelId: "4",
      value: "agg error",
      description: "COUNT function overcounts on outer join scenario",
      color: "#CB3945",
    },
    severity: SEVERITY.MEDIUM,
  },
  {
    bugId: "1204919",
    testId: "C7D8E9",
    isActive: true,
    label: {
      labelId: "2",
      value: "logic inconsistency",
      description: "Window function partition yields inconsistent offsets",
      color: "#DF4B41",
    },
    severity: SEVERITY.HIGH,
  },
  {
    bugId: "1204920",
    testId: "A1B2C3",
    isActive: false,
    label: {
      labelId: "1",
      value: "mismatch",
      description:
        "Inconsistent ordering in results vs expected reference output",
      color: "#206DAF",
    },
    severity: SEVERITY.CRITICAL,
  },
  {
    bugId: "1204921",
    testId: "A1B2C3",
    isActive: false,
    label: {
      labelId: "1",
      value: "mismatch",
      description:
        "Inconsistent ordering in results vs expected reference output",
      color: "#206DAF",
    },
    severity: SEVERITY.CRITICAL,
  },
];

export const labels: LabelType[] = [
  {
    labelId: 1,
    value: "mismatch",
    description: "Plan-based results differ after adding subquery filters",
    color: "#206DAF",
  },
  {
    labelId: 2,
    value: "logic inconsistency",
    description: "Window function partition yields inconsistent offsets",
    color: "#DF4B41",
  },
  {
    labelId: 3,
    value: "unexpected null",
    description: "NULL appears in columns defined as NOT NULL",
    color: "#48C389",
  },
  {
    labelId: 4,
    value: "Agg error",
    description: "SUM function yields different results on repeated runs",
    color: "#CB3945",
  },
  {
    labelId: 5,
    value: "indexing bug",
    description: "Partial index not applied under certain filter conditions",
    color: "#1AABC5",
  },
  {
    labelId: 11,
    color: "#FFFFF",
    description: "TCS3213 label test",
    value: "unexpected null",
  },
];

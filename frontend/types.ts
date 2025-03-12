import { SvgIconComponent } from "@mui/icons-material";

export interface NavLink {
  icon: SvgIconComponent;
  label: string;
  path: string;
  id: number;
}

export enum ORDER {
  ASCENDING = "asc",
  DESCENDING = "desc",
}

export enum SEVERITY {
  TRIVIAL = "trivial",
  LOW = "low",
  MEDIUM = "medium",
  HIGH = "high",
  CRITICAL = "critical",
}

export enum numThreads {
  ONE = 1,
  FOUR = 4,
  EIGHT = 8,
  SIXTEEN = 16,
  THIRTY_TWO = 32,
}

export interface LabelType {
  labelId: number;
  color: string; // color of label text
  description: string; // label description
  value: string; // label title
}

export interface BugType {
  bugId: number;
  bugTitle: string | null; // user-defined title for the bug
  testId: string;
  testTitle: string | null; // user-defined title for the associated test
  isActive: boolean; // resolved or active
  label: LabelType | null;
  severity: SEVERITY | null;
}

export interface TestType {
  testName: string;
  oracle: string;
  dbms: string;
  timeout: number;
  numTries: number;
  randomSeed: number;
  numThreads: numThreads;
}

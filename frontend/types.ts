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

export interface LabelType {
  labelId: number;
  color: string; // color of label text
  description: string; // label description
  value: string; // label title
}

export interface BugType {
  bugId: number;
  bugTitle: string | null; // user-defined title for the bug
  testId: number;
  testTitle: string | null; // user-defined title for the associated test
  isActive: boolean; // resolved or active
  label: LabelType | null;
  severity: SEVERITY | null;
  queries?: string[];
  schema?: string;
  stackTrace?: string;
}

export interface TestType {
  testId: number;
  testName: string;
  oracle: string;
  dbms: string;
  timeout: number;
  numTries: number;
  randomSeed: number;
  numThreads: number;
}

export interface QueryResult {
  [queryId: number]: string;
}

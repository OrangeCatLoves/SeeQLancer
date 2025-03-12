import { SvgIconComponent } from "@mui/icons-material";
import { TIMEOUT } from "dns";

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

export enum numTries {
  FIFTY = 50,
  HUNDRED = 100,
  HUNDRED_FIFTY = 150,
  TWO_HUNDRED = 200,
}

export enum timeout {
  NEGATIVE_ONE = -1,
  ONE = 1,
  FIVE = 5,
  TEN = 10,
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
  timeout: timeout;
  numTries: numTries;
  randomSeed: number;
  numThreads: numThreads;
}

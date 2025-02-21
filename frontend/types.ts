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
  LOW = "Low",
  MEDIUM = "Medium",
  HIGH = "High",
  CRITICAL = "Critical",
}

export interface LabelType {
  labelId: string; // unique internal label ID
  color: string; // color of label text
  description: string; // label description
  value: string; // label title
}

export interface BugType {
  bugId: string; // unique internal bug ID (displayed when bug has no title)
  bugTitle?: string; // user-defined title for the bug
  testId: string; // unique internal test ID (displayed when test has no title)
  testTitle?: string; // user-defined title for the associated test
  isActive: boolean; // resolved or active
  label: LabelType | null;
  severity: SEVERITY | null;
}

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
  color: string;
  description: string;
  value: string;
}

export interface BugType {
  bugId: string;
  bugTitle?: string;
  testId: string;
  isActive: boolean;
  label: LabelType | null;
  severity: SEVERITY;
}

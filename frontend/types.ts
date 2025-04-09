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

export type SqlFormatterDialect =
  | "sql"
  | "bigquery"
  | "db2"
  | "db2i"
  | "hive"
  | "mariadb"
  | "mysql"
  | "n1ql"
  | "plsql"
  | "postgresql"
  | "redshift"
  | "singlestoredb"
  | "snowflake"
  | "spark"
  | "sqlite"
  | "tidb"
  | "transactsql"
  | "trino"
  | "tsql";

export enum DBMS {
  duckdb = "duckdb",
  h2 = "h2",
  postgres = "postgres",
  sqlite3 = "sqlite3",
}

export enum SEVERITY {
  TRIVIAL = "trivial",
  LOW = "low",
  MEDIUM = "medium",
  HIGH = "high",
  CRITICAL = "critical",
}

export enum TEST_STATUS {
  IN_PROGRESS = "IN_PROGRESS",
  COMPLETED = "COMPLETED",
  FAILED = "FAILED",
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
  test: TestRun;
}

export interface TestType {
  testId: number;
  testName: string;
  oracle: string;
  database: DatabaseType;
  timeout: number;
  numTries: number;
  randomSeed: number;
  numThreads: number;
  maxExpressionDepth: number;
}

export interface QueryResult {
  [queryId: number]: string;
}

export interface DatabaseType {
  databaseId: number;
  title: string;
  hostname: string;
  port: string;
  dbms: DBMS;
  username?: string;
  password?: string;
}

export type TestRun = {
  testId: number;
  testName: string;
  startTime: number;
  endTime: number | null;
  status: TEST_STATUS;
  numSuccessfulActions: number;
  numUnsuccessfulActions: number;
  numBugs: number;
  oracle: string;
  database: DatabaseType;
  numTries: number;
  numThreads: number;
  timeoutSeconds: number;
  randomSeed: number;
};

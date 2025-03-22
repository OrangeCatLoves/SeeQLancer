import { BugType, NavLink, QueryResult, SEVERITY, DBMS, DatabaseType } from "./types";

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

export const fakeBugs: BugType[] = [
  {
    bugId: 1,
    bugTitle: "Mismatched Result Set Aggregation",
    testId: 101,
    testTitle: "SQL Aggregation Functions Test",
    isActive: true,
    label: {
      labelId: 109,
      color: "#3498DB",
      description: "NULL value issue",
      value: "NULL Bug",
    },
    severity: SEVERITY.LOW,
    queries: [
      `SELECT STRING_AGG(SIN(t1.c1)) FROM t0, v0 RIGHT JOIN t1 ON t1.c1 GROUP BY TIMESTAMP '1969-12-21 22:58:00'`,
      `SELECT STRING_AGG(SIN(t1.c1)) FROM t0, v0 RIGHT JOIN t1 ON t1.c1 GROUP BY TIMESTAMP '1969-12-21 22:58:00' 
         HAVING LOG2(0.9099182796655098) UNION ALL 
         SELECT STRING_AGG(SIN(t1.c1)) FROM t0, v0 RIGHT JOIN t1 ON t1.c1 GROUP BY TIMESTAMP '1969-12-21 22:58:00' 
         HAVING ((LOG2(0.9099182796655098)) IS NULL)`,
    ],
    schema: `CREATE TABLE t0 (c1 INT);CREATE TABLE t1 (c1 FLOAT);
    CREATE VIEW v0 AS SELECT c1 FROM t1 WHERE c1 > 0;
    INSERT INTO t0 VALUES (1), (2), (3);
    INSERT INTO t1 VALUES (0.5), (1.5), (2.5);
      `,
    stackTrace: `
        java.lang.AssertionError: The content of the result sets mismatch!
        Expected: [0.7059308985502504, 0.04628229918063639, ...]
        But got:  [0.7059308985502504, 0.7059308985502504, ...]
        at sqlancer.QueryManager.execute(QueryManager.java:56)
        at sqlancer.DBMSExecutor.run(DBMSExecutor.java:120)
        at java.base/java.util.concurrent.Executors$RunnableAdapter.call(Executors.java:515)
         java.lang.AssertionError: The content of the result sets mismatch!
        Expected: [0.7059308985502504, 0.04628229918063639, ...]
        But got:  [0.7059308985502504, 0.7059308985502504, ...]
        at sqlancer.QueryManager.execute(QueryManager.java:56)
        at sqlancer.DBMSExecutor.run(DBMSExecutor.java:120)
        at java.base/java.util.concurrent.Executors$RunnableAdapter.call(Executors.java:515)
         java.lang.AssertionError: The content of the result sets mismatch!
        Expected: [0.7059308985502504, 0.04628229918063639, ...]
        But got:  [0.7059308985502504, 0.7059308985502504, ...]
        at sqlancer.QueryManager.execute(QueryManager.java:56)
        at sqlancer.DBMSExecutor.run(DBMSExecutor.java:120)
        at java.base/java.util.concurrent.Executors$RunnableAdapter.call(Executors.java:515)
      `,
  },
  {
    bugId: 2,
    bugTitle: "Unexpected NULL Constraint Violation",
    testId: 102,
    testTitle: "Null Handling in Joins",
    isActive: false,
    label: {
      labelId: 109,
      color: "#3498DB",
      description: "NULL value issue",
      value: "NULL Bug",
    },
    severity: "MEDIUM" as SEVERITY,
    queries: [
      `SELECT * FROM t2 LEFT JOIN t3 ON t2.id = t3.fk WHERE t3.value IS NULL`,
    ],
    schema: `
        CREATE TABLE t2 (id SERIAL PRIMARY KEY);
        CREATE TABLE t3 (id SERIAL PRIMARY KEY, fk INT REFERENCES t2(id), value TEXT);
        INSERT INTO t2 DEFAULT VALUES;
        INSERT INTO t3 (value) VALUES ('test1');
      `,
    stackTrace: `
        java.sql.SQLException: NULL constraint violation on column "fk"
        at org.postgresql.jdbc.PgStatement.execute(PgStatement.java:425)
        at sqlancer.DBMSExecutor.run(DBMSExecutor.java:130)
      `,
  },
  {
    bugId: 3,
    bugTitle: "Division by Zero in Expression",
    testId: 103,
    testTitle: "Math Functions Stability",
    isActive: true,
    label: {
      labelId: 101,
      color: "#FF5733",
      description: "Critical memory issue",
      value: "Memory Bug",
    },
    severity: SEVERITY.HIGH,
    queries: [`SELECT c1 / 0 FROM t4`],
    schema: `
        CREATE TABLE t4 (c1 INT);
        INSERT INTO t4 VALUES (10);
      `,
    stackTrace: `
        java.sql.SQLException: ERROR: division by zero
        at org.postgresql.jdbc.PgStatement.executeQuery(PgStatement.java:392)
        at sqlancer.QueryManager.executeAndGet(QueryManager.java:80)
      `,
  },
  {
    bugId: 4,
    bugTitle: "Unexpected Infinite Recursion in CTE",
    testId: 104,
    testTitle: "Recursive Queries Performance",
    isActive: true,
    label: {
      labelId: 101,
      color: "#FF5733",
      description: "Critical memory issue",
      value: "Memory Bug",
    },
    severity: "HIGH" as SEVERITY,
    queries: [
      `WITH RECURSIVE cte AS (SELECT 1 UNION ALL SELECT c1 + 1 FROM cte) SELECT * FROM cte`,
    ],
    schema: `
        CREATE TABLE t5 (c1 INT);
      `,
    stackTrace: `
        java.lang.StackOverflowError
        at sqlancer.DBMSExecutor.run(DBMSExecutor.java:115)
        at sqlancer.QueryManager.execute(QueryManager.java:60)
      `,
  },
  {
    bugId: 5,
    bugTitle: "Floating Point Precision Mismatch",
    testId: 105,
    testTitle: "Floating Point Arithmetic Consistency",
    isActive: false,
    label: {
      labelId: 104,
      color: "#FF33A1",
      description: "Security flaw",
      value: "Injection Vulnerability",
    },
    severity: "LOW" as SEVERITY,
    queries: [`SELECT 0.1 + 0.2`],
    schema: `
        -- No schema needed for this test
      `,
    stackTrace: `
        java.lang.AssertionError: Expected 0.3 but got 0.30000000000000004
        at sqlancer.QueryManager.execute(QueryManager.java:58)
      `,
  },
  {
    bugId: 6,
    bugTitle: "Null pointer dereference",
    testId: 1,
    testTitle: "Memory leak check",
    isActive: true,
    label: {
      labelId: 101,
      color: "#FF5733",
      description: "Critical memory issue",
      value: "Memory Bug",
    },
    severity: SEVERITY.CRITICAL,
  },
  {
    bugId: 7,
    bugTitle: "Incorrect query result",
    testId: 1,
    testTitle: "Query validation test",
    isActive: true,
    label: {
      labelId: 102,
      color: "#33FF57",
      description: "Data inconsistency",
      value: "Query Issue",
    },
    severity: SEVERITY.HIGH,
  },
  {
    bugId: 8,
    bugTitle: "Deadlock in concurrent transactions",
    testId: 3,
    testTitle: "Concurrency test",
    isActive: false,
    label: {
      labelId: 103,
      color: "#3357FF",
      description: "Concurrency issue",
      value: "Deadlock",
    },
    severity: "MEDIUM" as SEVERITY,
  },
];

export const fakeQueryResults: QueryResult = {
  1: "[0.7059308985502504,0.04628229918063639,0.7059308985502504,0.04628229918063639,0.7059308985502504,0.04628229918063639,0.7059308985502504,0.04628229918063639,0.7059308985502504,0.04628229918063639,0.7059308985502504,0.04628229918063639,0.7059308985502504,0.04628229918063639,0.7059308985502504,0.04628229918063639,0.7059308985502504,0.04628229918063639,0.7059308985502504,0.04628229918063639,0.7059308985502504,0.04628229918063639,0.7059308985502504,0.04628229918063639,0.7059308985502504,0.04628229918063639,0.7059308985502504,0.04628229918063639,0.7059308985502504,0.04628229918063639,0.7059308985502504,0.04628229918063639,0.7059308985502504,0.04628229918063639,0.7059308985502504,0.04628229918063639,0.7059308985502504,0.04628229918063639,0.7059308985502504,0.04628229918063639,0.7059308985502504,0.04628229918063639,0.7059308985502504,0.04628229918063639,0.7059308985502504,0.04628229918063639,0.7059308985502504,0.04628229918063639,0.7059308985502504,0.04628229918063639,0.7059308985502504,0.04628229918063639,0.7059308985502504,0.04628229918063639,0.7059308985502504,0.04628229918063639,0.7059308985502504,0.04628229918063639,0.7059308985502504,0.04628229918063639,0.7059308985502504,0.04628229918063639,0.7059308985502504,0.04628229918063639,0.7059308985502504,0.04628229918063639,0.7059308985502504,0.04628229918063639,0.7059308985502504,0.04628229918063639,0.7059308985502504,0.04628229918063639,0.7059308985502504,0.04628229918063639,0.7059308985502504,0.04628229918063639,0.7059308985502504,0.04628229918063639,0.7059308985502504,0.04628229918063639,0.7059308985502504,0.04628229918063639,0.7059308985502504,0.04628229918063639,0.7059308985502504,0.04628229918063639,0.7059308985502504,0.04628229918063639,0.7059308985502504,0.04628229918063639,0.7059308985502504,0.04628229918063639,0.7059308985502504,0.04628229918063639,0.7059308985502504,0.04628229918063639,0.7059308985502504,0.04628229918063639,0.7059308985502504,0.04628229918063639,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0]",

  2: "[0.7059308985502504,0.7059308985502504,0.7059308985502504,0.7059308985502504,0.7059308985502504,0.7059308985502504,0.7059308985502504,0.7059308985502504,0.04628229918063639,0.04628229918063639,0.04628229918063639,0.04628229918063639,0.04628229918063639,0.04628229918063639,0.04628229918063639,0.04628229918063639,0.7059308985502504,0.7059308985502504,0.7059308985502504,0.7059308985502504,0.7059308985502504,0.7059308985502504,0.7059308985502504,0.7059308985502504,0.04628229918063639,0.04628229918063639,0.04628229918063639,0.04628229918063639,0.04628229918063639,0.04628229918063639,0.04628229918063639,0.04628229918063639,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0]",
};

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

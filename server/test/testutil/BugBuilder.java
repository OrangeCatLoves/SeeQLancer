package testutil;

import java.util.List;

import server.model.Bug;
import server.model.BugStatus;
import server.model.Label;
import server.model.Severity;
import server.model.Test;

/**
 * A utility class to help with building Bug objects, including pre-built Bug objects that can be used in testing.
 */
public class BugBuilder {

    private Long bugId;
    private String bugName;
    private Test test;
    private Severity severity;
    private Label bugLabel;
    private BugStatus bugStatus;
    private String stackTrace;
    private String time;
    private Long seedValue;
    private String schema;
    private List<String> queries;

    public static final Long DEFAULT_BUGID = 1L;
    public static final String DEFAULT_BUGNAME = "default test bug";
    public static final Test DEFAULT_TEST = TestBuilder.DEFAULT_TEST;
    public static final Severity DEFAULT_SEVERITY = Severity.MEDIUM;
    public static final Label DEFAULT_BUGLABEL = LabelBuilder.DEFAULT_LABEL;
    public static final BugStatus DEFAULT_BUGSTATUS = BugStatus.UNRESOLVED;
    public static final String DEFAULT_STACKTRACE = "--java.lang.AssertionError: UPDATE t1 SET c0=true;\n" +
            "\n" +
            "--\tat sqlancer.common.query.SQLQueryAdapter.checkException(SQLQueryAdapter.java:124)\n" +
            "\n" +
            "--\tat sqlancer.common.query.SQLQueryAdapter.execute(SQLQueryAdapter.java:106)\n" +
            "\n" +
            "--\tat sqlancer.Main$QueryManager.execute(Main.java:383)\n" +
            "\n" +
            "--\tat sqlancer.GlobalState.executeStatement(GlobalState.java:108)\n" +
            "\n" +
            "--\tat sqlancer.StatementExecutor.executeStatements(StatementExecutor.java:70)\n" +
            "\n" +
            "--\tat sqlancer.duckdb.DuckDBProvider.generateDatabase(DuckDBProvider.java:122)\n" +
            "\n" +
            "--\tat sqlancer.duckdb.DuckDBProvider.generateDatabase(DuckDBProvider.java:1)\n" +
            "\n" +
            "--\tat sqlancer.ProviderAdapter.generateAndTestDatabase(ProviderAdapter.java:52)\n" +
            "\n" +
            "--\tat sqlancer.Main$DBMSExecutor.run(Main.java:496)\n" +
            "\n" +
            "--\tat sqlancer.Main$2.run(Main.java:713)\n" +
            "\n" +
            "--\tat sqlancer.Main$2.runThread(Main.java:695)\n" +
            "\n" +
            "--\tat sqlancer.Main$2.run(Main.java:686)\n" +
            "\n" +
            "--\tat java.base/java.util.concurrent.ThreadPoolExecutor.runWorker(ThreadPoolExecutor.java:1136)\n" +
            "\n" +
            "--\tat java.base/java.util.concurrent.ThreadPoolExecutor$Worker.run(ThreadPoolExecutor.java:635)\n" +
            "\n" +
            "--\tat java.base/java.lang.Thread.run(Thread.java:840)\n" +
            "\n" +
            "--Caused by: java.sql.SQLException: java.sql.SQLException: Constraint Error: duplicate key \"c0: 1.0\" violates unique constraint\n" +
            "\n" +
            "--\tat org.duckdb.DuckDBPreparedStatement.execute(DuckDBPreparedStatement.java:142)\n" +
            "\n" +
            "--\tat org.duckdb.DuckDBPreparedStatement.execute(DuckDBPreparedStatement.java:174)\n" +
            "\n" +
            "--\tat sqlancer.common.query.SQLQueryAdapter.execute(SQLQueryAdapter.java:100)\n" +
            "\n" +
            "--\t... 13 more\n" +
            "\n" +
            "--Caused by: java.sql.SQLException: Constraint Error: duplicate key \"c0: 1.0\" violates unique constraint\n" +
            "\n" +
            "--\tat org.duckdb.DuckDBNative.duckdb_jdbc_execute(Native Method)\n" +
            "\n" +
            "--\tat org.duckdb.DuckDBPreparedStatement.execute(DuckDBPreparedStatement.java:129)\n" +
            "\n" +
            "--\t... 15 more\n" +
            "\n" +
            "--";
    public static final String DEFAULT_TIME = "2025-03-31T12:00:00";
    public static final Long DEFAULT_SEEDVALUE = -1L;
    public static final String DEFAULT_SCHEMA = "CREATE TABLE t0(c0 BOOLEAN UNIQUE DEFAULT(false), PRIMARY KEY(c0));\n" +
            "CREATE TABLE t1(c0 REAL UNIQUE NOT NULL, PRIMARY KEY(c0));\n" +
            "ANALYZE;\n" +
            "INSERT INTO t1(c0) VALUES ('b}be|x');\n" +
            "INSERT INTO t0(c0) VALUES (-1898383307);\n" +
            "INSERT INTO t1(c0) VALUES (true);\n" +
            "INSERT INTO t1(c0) VALUES (1758016959);\n" +
            "UPDATE t1 SET c0='-1898383307';\n" +
            "UPDATE t0 SET c0=DATE '1970-01-23';\n" +
            "UPDATE t0 SET c0='-M)m';";
    public static final List<String> DEFAULT_QUERIES = List.of("default query 1", "default query 2");

    /**
     * Creates a {@code BugBuilder} with the default details.
     */
    public BugBuilder() {
        bugId = DEFAULT_BUGID;
        bugName = DEFAULT_BUGNAME;
        test = DEFAULT_TEST;
        severity = DEFAULT_SEVERITY;
        bugLabel = DEFAULT_BUGLABEL;
        bugStatus = DEFAULT_BUGSTATUS;
        stackTrace = DEFAULT_STACKTRACE;
        time = DEFAULT_TIME;
        seedValue = DEFAULT_SEEDVALUE;
        schema = DEFAULT_SCHEMA;
        queries = DEFAULT_QUERIES;
    }

    /**
     * Sets the {@code bugId} of the {@code Bug} that we are building.
     */
    public BugBuilder withBugId(Long bugId) {
        this.bugId = bugId;
        return this;
    }

    /**
     * Sets the {@code bugName} of the {@code Bug} that we are building.
     */
    public BugBuilder withBugName(String bugName) {
        this.bugName = bugName;
        return this;
    }

    /**
     * Sets the {@code bugName} of the {@code Bug} that we are building.
     */
    public BugBuilder withTest(Test test) {
        this.test = test;
        return this;
    }

    /**
     * Sets the {@code severity} of the {@code Bug} that we are building.
     */
    public BugBuilder withSeverity(Severity severity) {
        this.severity = severity;
        return this;
    }

    /**
     * Sets the {@code bugLabel} of the {@code Bug} that we are building.
     */
    public BugBuilder withBugLabel(Label bugLabel) {
        this.bugLabel = bugLabel;
        return this;
    }

    /**
     * Sets the {@code bugStatus} of the {@code Bug} that we are building.
     */
    public BugBuilder withBugStatus(BugStatus bugStatus) {
        this.bugStatus = bugStatus;
        return this;
    }

    /**
     * Sets the {@code stackTrace} of the {@code Bug} that we are building.
     */
    public BugBuilder withStackTrace(String stackTrace) {
        this.stackTrace = stackTrace;
        return this;
    }

    /**
     * Sets the {@code time} of the {@code Bug} that we are building.
     */
    public BugBuilder withTime(String time) {
        this.time = time;
        return this;
    }

    /**
     * Sets the {@code seedValue} of the {@code Bug} that we are building.
     */
    public BugBuilder withSeedValue(Long seedValue) {
        this.seedValue = seedValue;
        return this;
    }

    /**
     * Sets the {@code schema} of the {@code Bug} that we are building.
     */
    public BugBuilder withSchema(String schema) {
        this.schema = schema;
        return this;
    }

    /**
     * Sets the {@code queries} of the {@code Bug} that we are building.
     */
    public BugBuilder withQueries(List<String> queries) {
        this.queries = queries;
        return this;
    }

    public Bug build() {
        Bug bug = new Bug(this.test, this.bugStatus, this.stackTrace, this.seedValue, this.schema);
        bug.setBugName(this.bugName);
        bug.setSeverity(this.severity);
        bug.setBugLabel(this.bugLabel);
        bug.setTime(this.time);
        bug.setQueries(this.queries);
        bug.setBugId(this.bugId);
        return bug;
    }

    /**
     * Builds a default bug for testing
     */
    public static final Bug DEFAULT_BUG = new BugBuilder().build();

    /**
     * Builds a valid bug for testing
     */
    public static final Bug VALID_BUG_2 = new BugBuilder().withBugId(2L).withBugName("test bug 2")
            .withTest(DEFAULT_TEST).withSeverity(Severity.LOW).withBugStatus(BugStatus.UNRESOLVED)
            .withTime("2025-03-29T10:53:23").withSeedValue(20L).withQueries(List.of("bug 2 query 1", "bug 2 query 2"))
            .withBugLabel(LabelBuilder.VALID_LABEL_2)
            .withStackTrace("--java.lang.AssertionError: INSERT INTO t0(c0) VALUES (TIMESTAMP '1970-01-13 13:22:09');\n" +
                    "\n" +
                    "--\tat sqlancer.common.query.SQLQueryAdapter.checkException(SQLQueryAdapter.java:124)\n" +
                    "\n" +
                    "--\tat sqlancer.common.query.SQLQueryAdapter.execute(SQLQueryAdapter.java:106)\n" +
                    "\n" +
                    "--\tat sqlancer.Main$QueryManager.execute(Main.java:383)\n" +
                    "\n" +
                    "--\tat sqlancer.GlobalState.executeStatement(GlobalState.java:108)\n" +
                    "\n" +
                    "--\tat sqlancer.StatementExecutor.executeStatements(StatementExecutor.java:70)\n" +
                    "\n" +
                    "--\tat sqlancer.duckdb.DuckDBProvider.generateDatabase(DuckDBProvider.java:122)\n" +
                    "\n" +
                    "--\tat sqlancer.duckdb.DuckDBProvider.generateDatabase(DuckDBProvider.java:1)\n" +
                    "\n" +
                    "--\tat sqlancer.ProviderAdapter.generateAndTestDatabase(ProviderAdapter.java:52)\n" +
                    "\n" +
                    "--\tat sqlancer.Main$DBMSExecutor.run(Main.java:496)\n" +
                    "\n" +
                    "--\tat sqlancer.Main$2.run(Main.java:713)\n" +
                    "\n" +
                    "--\tat sqlancer.Main$2.runThread(Main.java:695)\n" +
                    "\n" +
                    "--\tat sqlancer.Main$2.run(Main.java:686)\n" +
                    "\n" +
                    "--\tat java.base/java.util.concurrent.ThreadPoolExecutor.runWorker(ThreadPoolExecutor.java:1136)\n" +
                    "\n" +
                    "--\tat java.base/java.util.concurrent.ThreadPoolExecutor$Worker.run(ThreadPoolExecutor.java:635)\n" +
                    "\n" +
                    "--\tat java.base/java.lang.Thread.run(Thread.java:840)\n" +
                    "\n" +
                    "--Caused by: java.sql.SQLException: java.sql.SQLException: Constraint Error: duplicate key \"c0: 1970-01-13\" violates primary key constraint\n" +
                    "\n" +
                    "--\tat org.duckdb.DuckDBPreparedStatement.execute(DuckDBPreparedStatement.java:142)\n" +
                    "\n" +
                    "--\tat org.duckdb.DuckDBPreparedStatement.execute(DuckDBPreparedStatement.java:174)\n" +
                    "\n" +
                    "--\tat sqlancer.common.query.SQLQueryAdapter.execute(SQLQueryAdapter.java:100)\n" +
                    "\n" +
                    "--\t... 13 more\n" +
                    "\n" +
                    "--Caused by: java.sql.SQLException: Constraint Error: duplicate key \"c0: 1970-01-13\" violates primary key constraint\n" +
                    "\n" +
                    "--\tat org.duckdb.DuckDBNative.duckdb_jdbc_execute(Native Method)\n" +
                    "\n" +
                    "--\tat org.duckdb.DuckDBPreparedStatement.execute(DuckDBPreparedStatement.java:129)\n" +
                    "\n" +
                    "--\t... 15 more\n" +
                    "\n" +
                    "--")
            .withSchema("CREATE TABLE t0(c0 DATE, PRIMARY KEY(c0));\n" +
                    "CREATE INDEX i2 ON t0(c0 );\n" +
                    "INSERT INTO t0(c0) VALUES (TIMESTAMP '1969-12-12 20:11:22'), (DATE '292278994-08-17');\n" +
                    "INSERT INTO t0(c0) VALUES ('iUm^HkZ!'), (DATE '1969-12-21'), (0.6999502353789657);\n" +
                    "INSERT INTO t0(c0) VALUES (0.36669211947501723);\n" +
                    "INSERT INTO t0(c0) VALUES (DATE '1969-12-18');\n" +
                    "INSERT INTO t0(c0) VALUES (DATE '1970-01-13');\n" +
                    "INSERT INTO t0(c0) VALUES (DATE '1969-12-12'), (DEFAULT);\n" +
                    "INSERT INTO t0(c0) VALUES (TIMESTAMP '1969-12-21 05:37:12');\n" +
                    "CREATE UNIQUE INDEX i2 ON t0(c0 );\n" +
                    "CREATE UNIQUE INDEX i3 ON t0(c0 );\n" +
                    "CREATE VIEW v0(c0) AS SELECT t0.c0 FROM t0 WHERE t0.c0 GROUP BY DATE '1970-01-14' HAVING t0.c0 LIMIT 934975880 OFFSET 1680701003;\n" +
                    "CREATE VIEW v0(c0, c1, c2) AS SELECT 'wG', ((t0.c0) COLLATE NOCASE), COALESCE(t0.c0, 0.28752320082970517, (((CASE TIMESTAMP '1970-01-06 04:39:54' WHEN t0.c0 THEN 'mDrdb[&X' ELSE t0.c0 END ))<(true))) FROM t0 WHERE (((((CASE TIMESTAMP '1969-12-07 12:01:14' WHEN t0.c0 THEN 1.109063682E9 ELSE t0.c0 END ))AND(t0.c0))) COLLATE POSIX) GROUP BY t0.c0 LIMIT 1812332073 OFFSET 1101661989;\n" +
                    "CREATE VIEW v0(c0) AS SELECT (t0.c0 NOT IN (TIMESTAMP '1969-12-16 00:14:06', -1692691790, (CASE t0.c0 WHEN t0.c0 THEN t0.c0 ELSE ((t0.c0)*(t0.c0)) END ))) FROM t0 WHERE TIMESTAMP '1969-12-24 08:34:50' GROUP BY t0.c0 ORDER BY '', t0.c0, t0.c0 DESC;\n" +
                    "CREATE VIEW v0(c0, c1, c2) AS SELECT ((((false)-(t0.c0)))AND(((((t0.c0)AND(true))) IS NULL))), t0.c0, ((((((t0.c0)&(t0.c0))) COLLATE POSIX)) IS NOT NULL) FROM t0 WHERE (CASE ('' IN (t0.c0)) WHEN ((DATE '1970-01-03' BETWEEN false AND '뢧Bb4B') IN (((DATE '1970-01-06')!~(0.3538994987628118)))) THEN ((TIMESTAMP '1969-12-16 00:14:06')LIKE(t0.c0)) ELSE DATE '1970-01-16' END ) ORDER BY -1.408553179E9 DESC, ((((DATE '1969-12-16')AND((+ t0.c0)))) COLLATE NOACCENT), ((PRINTF((((ACOS((CASE t0.c0 WHEN (t0.c0 LIKE t0.c0 ESCAPE true) THEN -9.57167165E8 WHEN '뢧Bb4B' THEN DATE '1969-12-12' WHEN (t0.c0 NOT IN (t0.c0)) THEN ((t0.c0)|((CASE TIMESTAMP '1970-01-15 14:25:57' WHEN t0.c0 THEN t0.c0 ELSE t0.c0 END ))) ELSE (('')+(t0.c0)) END ))) ::VARCHAR) IN (false)))) ::BOOLEAN) DESC LIMIT 636759659;\n" +
                    "CREATE VIEW v0(c0, c1, c2, c3, c4) AS SELECT ((('+&')~(t0.c0)) IN (false, t0.c0, 0.3538994987628118)), (((NOT TIMESTAMP '1970-01-03 10:38:43'))>(DATE '1970-01-13')), t0.c0, (((CASE ((false) ::TINYINT) WHEN t0.c0 THEN (CASE t0.c0 WHEN DATE '1969-12-26' THEN 0.42683924621285785 WHEN t0.c0 THEN '' WHEN DATE '1969-12-29' THEN t0.c0 ELSE t0.c0 END ) WHEN ((-768022571)OR(0.840497099390728)) THEN (0.6766166633644177 BETWEEN 1.108589819E9 AND TIMESTAMP '1970-01-09 10:40:38') WHEN (false BETWEEN 0.6347728923792234 AND DATE '1970-01-14') THEN (CASE '-544981017' WHEN 0.011680137151538705 THEN t0.c0 WHEN t0.c0 THEN t0.c0 WHEN false THEN t0.c0 ELSE 0.39274718920851026 END ) ELSE t0.c0 END ))-(((1367046229 LIKE 1551198787 ESCAPE true) LIKE (t0.c0 IN (TIMESTAMP '1969-12-12 13:11:07')) ESCAPE true))), ((((true)AND(((t0.c0)SIMILAR TO(DATE '1969-12-08'))))) IS NULL) FROM t0 WHERE ((1830596843) COLLATE NOCASE) HAVING XOR((VAR_POP(t0.c0) IN (-7.68022571E8)), (WEEKDAY(0.11390311063914482) LIKE (DATE '1970-01-03' LIKE ((437652033) IS NOT NULL) ESCAPE 0.35375100512510593) ESCAPE t0.c0));\n" +
                    "CREATE VIEW v0(c0) AS SELECT (CASE t0.c0 WHEN ((t0.c0)AND(TIMESTAMP '1970-01-21 14:32:48')) THEN t0.c0 ELSE t0.c0 END ) FROM t0 HAVING REGEXP_MATCHES(STDDEV_POP(t0.c0), 0.6595258719466133);\n" +
                    "CREATE VIEW v0(c0, c1, c2) AS SELECT ((((t0.c0)!=(214486939)) BETWEEN 0.5051907047626424 AND DATE '1969-12-29') IN ((((t0.c0) COLLATE POSIX) NOT BETWEEN -277462875 AND (t0.c0 NOT IN (0.19333942583231245, t0.c0, t0.c0))))), t0.c0, (WEEKDAY((- ((false) ::DATETIME))) BETWEEN (0.6705342576052921 LIKE ((true)<<(DATE '1970-01-08')) ESCAPE ((true) IS NULL)) AND ((t0.c0 BETWEEN 1210005181 AND t0.c0) LIKE true ESCAPE 1.753368015E9)) FROM t0 WHERE 4.21794384E8 LIMIT 1611581136;\n" +
                    "CREATE VIEW v0(c0) AS SELECT 0.5013225811031019 FROM t0 WHERE (TIMESTAMP '1969-12-13 14:16:58' IN (t0.c0, ACOS(TIMESTAMP '1970-01-04 22:44:03'), t0.c0)) GROUP BY 'S&', t0.c0, ((DATE '1969-12-24')!=(t0.c0)), ((1796967196)NOT SIMILAR TO(t0.c0)), ((0.031831108617144444)+(t0.c0)) HAVING TIMESTAMP '1970-01-22 02:39:27' OFFSET 1686379895;\n" +
                    "CREATE VIEW v17(c0) AS SELECT (((CASE ((DATE '1970-01-14')AND(t0.c0)) WHEN t0.c0 THEN t0.c0 WHEN ((t0.c0)OR(TIMESTAMP '1970-01-20 03:28:20')) THEN t0.c0 WHEN t0.c0 THEN t0.c0 ELSE IFNULL(DATE '1969-12-29', ((0.39661899149272417)|(0.4604787318032397))) END ))+((0.2869418526621278 NOT IN (t0.c0)))) FROM t0 ORDER BY DATE '1970-01-17' LIMIT 1945149215;\n" +
                    "CREATE VIEW v0(c0) AS SELECT 'tp7K}<ᮭK[' FROM t0 GROUP BY ((t0.c0) ::DOUBLE) HAVING ((DATE '1970-01-23') ::BOOLEAN) LIMIT 1724134585 OFFSET 370694933;\n" +
                    "CREATE UNIQUE INDEX i2 ON t0(c0 );\n" +
                    "CREATE UNIQUE INDEX i0 ON t0(c0 );\n" +
                    "INSERT INTO t0(c0) VALUES (0.18590798704924694);\n" +
                    "INSERT INTO t0(c0) VALUES ('gN0i'), (1.161230104E9), (419645934);\n" +
                    "INSERT INTO t0(c0) VALUES (-1818856709);\n" +
                    "INSERT INTO t0(c0) VALUES (true);\n" +
                    "INSERT INTO t0(c0) VALUES (false);\n" +
                    "INSERT INTO t0(c0) VALUES (true);\n" +
                    "INSERT INTO t0(c0) VALUES (TIMESTAMP '1969-12-12 13:48:09'), (TIMESTAMP '1969-12-30 19:35:57');\n" +
                    "CREATE INDEX i4 ON t0(c0 );\n" +
                    "INSERT INTO t0(c0) VALUES (2059941537), (false), (DATE '1969-12-21');\n" +
                    "INSERT INTO t0(c0) VALUES (true);\n" +
                    "INSERT INTO t0(c0) VALUES (true), (DATE '1969-12-08'), (DATE '1970-01-20');\n" +
                    "INSERT INTO t0(c0) VALUES (1.895726814E9);\n" +
                    "INSERT INTO t0(c0) VALUES (DEFAULT), (1645419739);\n" +
                    "INSERT INTO t0(c0) VALUES (1030718355);\n" +
                    "INSERT INTO t0(c0) VALUES (false);").build();

    /**
     * Builds a valid bug for testing
     */
    public static final Bug VALID_BUG_3 = new BugBuilder().withBugId(3L).withBugName("test bug 3")
            .withTest(DEFAULT_TEST).withSeverity(Severity.CRITICAL).withBugStatus(BugStatus.RESOLVED)
            .withStackTrace("stack trace 3").withTime("2023-08-10T11:32:10").withSeedValue(30L).withSchema("schema 3")
            .withQueries(List.of("bug 3 query 1", "bug 3 query 2")).withBugLabel(LabelBuilder.VALID_LABEL_3).build();

    /**
     * Builds a valid bug with empty {@code bugName}, {@code severity}, {@code bugLabel} for testing
     */
    public static final Bug VALID_BUG_EMPTY_FIELDS = new BugBuilder().withBugId(99L).withBugName(null)
            .withTest(DEFAULT_TEST).withSeverity(null).withBugStatus(BugStatus.UNRESOLVED)
            .withStackTrace("stack trace empty fields").withTime("2026-10-10T10:23:11").withSeedValue(30L)
            .withSchema("schema empty fields").withQueries(List.of("bug query 1", "bug query 2"))
            .withBugLabel(null).build();
}

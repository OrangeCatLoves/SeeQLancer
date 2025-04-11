package testutil;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

import server.model.Bug;
import server.model.BugStatus;
import server.model.Database;
import server.model.Severity;
import server.model.Test;
import server.model.TestStatus;

/**
 * A utility class to help with building Test objects, including pre-built Test objects that can be used in testing.
 */
public class TestBuilder {

    private Long testId;
    private String testName;
    private LocalDateTime startDateTime;
    private LocalDateTime endDateTime;
    private String oracle;
    private Database databaseToTest;
    private int timeout;
    private int numTries;
    private int randomSeed;
    private int numThreads;
    private TestStatus status;
    private long numSuccessfulActions;
    private long numUnsuccessfulActions;
    private int maxExpressionDepth;
    private List<Bug> bugs = new ArrayList<>();

    public static final Long DEFAULT_TESTID = 1L;
    public static final String DEFAULT_TESTNAME = "default test";
    public static final LocalDateTime DEFAULT_STARTDATETIME = LocalDateTime.of(2024, 1, 1, 0, 0);
    public static final LocalDateTime DEFAULT_ENDDATETIME = LocalDateTime.of(2024, 1, 1, 12, 0);
    public static final String DEFAULT_ORACLE = "NOREC";
    public static final Database DEFAULT_DATABASE_TO_TEST = new Database("Default DuckDB", "duckdb", "" , "" , "" , "" );
    public static final int DEFAULT_TIMEOUT = -1;
    public static final int DEFAULT_NUMTRIES = 100;
    public static final int DEFAULT_RANDOMSEED = -1;
    public static final int DEFAULT_NUMTHREADS = 8;
    public static final TestStatus DEFAULT_TEST_STATUS = TestStatus.COMPLETED;
    public static final long DEFAULT_NUM_SUCCESSFUL_ACTIONS = 100000;
    public static final long DEFAULT_NUM_UNSUCCESSFUL_ACTIONS = 200000;
    public static final int DEFAULT_MAX_EXPRESSION_DEPTH = 3;
    public static final List<Bug> DEFAULT_BUGS_LIST = new ArrayList<>();

    /**
     * Constructs a TestBuilder with default values.
     */
    public TestBuilder() {
        this.testId = DEFAULT_TESTID;
        this.testName = DEFAULT_TESTNAME;
        this.startDateTime = DEFAULT_STARTDATETIME;
        this.endDateTime = DEFAULT_ENDDATETIME;
        this.oracle = DEFAULT_ORACLE;
        this.databaseToTest = DEFAULT_DATABASE_TO_TEST;
        this.timeout = DEFAULT_TIMEOUT;
        this.numTries = DEFAULT_NUMTRIES;
        this.randomSeed = DEFAULT_RANDOMSEED;
        this.numThreads = DEFAULT_NUMTHREADS;
        this.status = DEFAULT_TEST_STATUS;
        this.numSuccessfulActions = DEFAULT_NUM_SUCCESSFUL_ACTIONS;
        this.numUnsuccessfulActions = DEFAULT_NUM_UNSUCCESSFUL_ACTIONS;
        this.maxExpressionDepth = DEFAULT_MAX_EXPRESSION_DEPTH;
        this.bugs = DEFAULT_BUGS_LIST;
    }

    /**
     * Sets the {@code testId} of the {@code Test} that we are building.
     */
    public TestBuilder withTestId(Long testId) {
        this.testId = testId;
        return this;
    }

    /**
     * Sets the {@code testName} of the {@code Test} that we are building.
     */
    public TestBuilder withTestName(String testName) {
        this.testName = testName;
        return this;
    }

    /**
     * Sets the {@code startDateTime} of the {@code Test} that we are building.
     */
    public TestBuilder withStartDateTime(LocalDateTime startDateTime) {
        this.startDateTime = startDateTime;
        return this;
    }

    /**
     * Sets the {@code endDateTime} of the {@code Test} that we are building.
     */
    public TestBuilder withEndDateTime(LocalDateTime endDateTime) {
        this.endDateTime = endDateTime;
        return this;
    }

    /**
     * Sets the {@code oracle} of the {@code Test} that we are building.
     */
    public TestBuilder withOracle(String oracle) {
        this.oracle = oracle;
        return this;
    }

    /**
     * Sets the {@code databaseToTest} of the {@code Test} that we are building.
     */
    public TestBuilder withDatabaseToTest(Database databaseToTest) {
        this.databaseToTest = databaseToTest;
        return this;
    }

    /**
     * Sets the {@code timeout} of the {@code Test} that we are building.
     */
    public TestBuilder withTimeout(int timeout) {
        this.timeout = timeout;
        return this;
    }

    /**
     * Sets the {@code numTries} of the {@code Test} that we are building.
     */
    public TestBuilder withNumTries(int numTries) {
        this.numTries = numTries;
        return this;
    }

    /**
     * Sets the {@code randomSeed} of the {@code Test} that we are building.
     */
    public TestBuilder withRandomSeed(int randomSeed) {
        this.randomSeed = randomSeed;
        return this;
    }

    /**
     * Sets the {@code numThreads} of the {@code Test} that we are building.
     */
    public TestBuilder withNumThreads(int numThreads) {
        this.numThreads = numThreads;
        return this;
    }

    /**
     * Sets the {@code testStatus} of the {@code Test} that we are building.
     */
    public TestBuilder withTestStatus(TestStatus testStatus) {
        this.status = testStatus;
        return this;
    }

    /**
     * Sets the {@code numSuccessfulActions} of the {@code Test} that we are building.
     */
    public TestBuilder withNumSuccessfulActions(long numSuccessfulActions) {
        this.numSuccessfulActions = numSuccessfulActions;
        return this;
    }

    /**
     * Sets the {@code numUnsuccessfulActions} of the {@code Test} that we are building.
     */
    public TestBuilder withNumUnsuccessfulActions(long numUnsuccessfulActions) {
        this.numUnsuccessfulActions = numUnsuccessfulActions;
        return this;
    }

    /**
     * Sets the {@code maxExpressionDepth} of the {@code Test} that we are building.
     */
    public TestBuilder withMaxExpressionDepth(int maxExpressionDepth) {
        this.maxExpressionDepth = maxExpressionDepth;
        return this;
    }

    /**
     * Sets the {@code bugs} of the {@code Test} that we are building.
     */
    public TestBuilder withBugs(List<Bug> bugs) {
        this.bugs = bugs;
        return this;
    }

    public Test build() {
        Test test = new Test(testName, oracle, timeout, numTries, randomSeed, numThreads,
                maxExpressionDepth, databaseToTest);
        test.setStartDateTime(startDateTime);
        test.setEndDateTime(endDateTime);
        test.setStatus(status);
        test.setNumSuccessfulActions(numSuccessfulActions);
        test.setNumUnsuccessfulActions(numUnsuccessfulActions);
        test.setTestId(testId);
        return test;
    }

    /**
     * Builds a default test that corresponds to {@code TestRequestBuilder.DEFAULT_TEST_REQUEST} for testing
     */
    public static final Test DEFAULT_TEST = new TestBuilder().build();

    /**
     * Builds a valid test that corresponds to {@code TestRequestBuilder.VALID_TEST_REQUEST_2} for testing
     */
    public static final Test VALID_TEST_2 = new TestBuilder().withTestId(2L).withTestName("test 2")
            .withStartDateTime(LocalDateTime.of(2000, 2, 2, 11, 40))
            .withEndDateTime(LocalDateTime.of(2000, 2, 2, 11, 50))
            .withOracle("WHERE").withDatabaseToTest(new Database("default postgresSQL", "postgres",
                    "", "", "", ""))
            .withTimeout(-1).withNumTries(50).withRandomSeed(20).withNumThreads(16)
            .withTestStatus(TestStatus.COMPLETED).withNumSuccessfulActions(200000).withNumUnsuccessfulActions(400000)
            .withMaxExpressionDepth(10)
            .withBugs(Arrays.asList(BugBuilder.VALID_BUG_2, BugBuilder.VALID_BUG_EMPTY_FIELDS)).build();

    /**
     * Builds a running test that corresponds to {@code TestRequestBuilder.}
     */
    public static final Test RUNNING_TEST = new TestBuilder().withTestId(5L).withTestName("running test")
            .withStartDateTime(LocalDateTime.of(2000, 2, 2, 11, 40))
            .withEndDateTime(null)
            .withOracle("WHERE").withDatabaseToTest(DatabaseBuilder.DEFAULT_DATABASE)
            .withTimeout(-1).withNumTries(100).withRandomSeed(80).withNumThreads(16)
            .withTestStatus(TestStatus.IN_PROGRESS).withNumSuccessfulActions(12345).withNumUnsuccessfulActions(45678)
            .withMaxExpressionDepth(3)
            .withBugs(new ArrayList<>()).build();

    /**
     * Builds a valid test with no end data time
     */
    public static final Test VALID_TEST_NOENDDATETIME = new TestBuilder().withTestId(3L)
            .withTestName("test with no end datetime")
            .withStartDateTime(LocalDateTime.of(2010, 5, 5, 9, 20))
            .withEndDateTime(null)
            .withOracle("WHERE").withDatabaseToTest(DatabaseBuilder.DEFAULT_DATABASE)
            .withTimeout(1000).withNumTries(20).withRandomSeed(3000).withNumThreads(16)
            .withTestStatus(TestStatus.IN_PROGRESS).withNumSuccessfulActions(500000).withNumUnsuccessfulActions(800000)
            .withMaxExpressionDepth(5)
            .withBugs(Arrays.asList(BugBuilder.VALID_BUG_2, BugBuilder.VALID_BUG_EMPTY_FIELDS)).build();
}

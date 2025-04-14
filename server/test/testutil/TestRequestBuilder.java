package testutil;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

import server.model.Bug;
import server.model.Database;
import server.model.Test;
import server.model.TestRequest;
import server.model.TestStatus;

/**
 * A utility class to help with building TestRequest objects, including pre-built TestRequest objects that can be
 * used in testing.
 */
public class TestRequestBuilder {

    private String testName;
    private String oracle;
    private Long databaseId;
    private int timeout;
    private int numTries;
    private int randomSeed;
    private int numThreads;
    private int maxExpressionDepth;

    public static final String DEFAULT_TESTNAME = "default test";
    public static final String DEFAULT_ORACLE = "NOREC";
    public static final Long DEFAULT_DATABASEID = 1L;
    public static final int DEFAULT_TIMEOUT = -1;
    public static final int DEFAULT_NUM_TRIES = 100;
    public static final int DEFAULT_RANDOM_SEED = -1;
    public static final int DEFAULT_NUM_THREADS = 8;
    public static final int DEFAULT_MAX_EXPRESSION_DEPTH = 3;

    /**
     * Constructs a TestRequestBuilder with default values.
     */
    public TestRequestBuilder() {
        this.testName = DEFAULT_TESTNAME;
        this.oracle = DEFAULT_ORACLE;
        this.databaseId = DEFAULT_DATABASEID;
        this.timeout = DEFAULT_TIMEOUT;
        this.numTries = DEFAULT_NUM_TRIES;
        this.randomSeed = DEFAULT_RANDOM_SEED;
        this.numThreads = DEFAULT_NUM_THREADS;
        this.maxExpressionDepth = DEFAULT_MAX_EXPRESSION_DEPTH;
    }

    /**
     * Sets the {@code testName} of the {@code TestRequest} that we are building.
     */
    public TestRequestBuilder withTestName(String testName) {
        this.testName = testName;
        return this;
    }

    /**
     * Sets the {@code oracle} of the {@code TestRequest} that we are building.
     */
    public TestRequestBuilder withOracle(String oracle) {
        this.oracle = oracle;
        return this;
    }

    /**
     * Sets the {@code databaseId} of the {@code TestRequest} that we are building.
     */
    public TestRequestBuilder withDatabaseId(Long databaseId) {
        this.databaseId = databaseId;
        return this;
    }

    /**
     * Sets the {@code timeout} of the {@code TestRequest} that we are building.
     */
    public TestRequestBuilder withTimeout(int timeout) {
        this.timeout = timeout;
        return this;
    }

    /**
     * Sets the {@code numTries} of the {@code TestRequest} that we are building.
     */
    public TestRequestBuilder withNumTries(int numTries) {
        this.numTries = numTries;
        return this;
    }

    /**
     * Sets the {@code randomSeed} of the {@code TestRequest} that we are building.
     */
    public TestRequestBuilder withRandomSeed(int randomSeed) {
        this.randomSeed = randomSeed;
        return this;
    }

    /**
     * Sets the {@code numThreads} of the {@code TestRequest} that we are building.
     */
    public TestRequestBuilder withNumThreads(int numThreads) {
        this.numThreads = numThreads;
        return this;
    }

    /**
     * Sets the {@code maxExpressionDepth} of the {@code TestRequest} that we are building.
     */
    public TestRequestBuilder withMaxExpressionDepth(int maxExpressionDepth) {
        this.maxExpressionDepth = maxExpressionDepth;
        return this;
    }

    public TestRequest build() {
        TestRequest testRequest = new TestRequest(testName, oracle, databaseId, timeout, numTries,
                randomSeed, numThreads, maxExpressionDepth);
        return testRequest;
    }

    /**
     * Builds a default TestRequest that corresponds {@code TestBuilder.DEFAULT_TEST} for testing
     */
    public static final TestRequest DEFAULT_TEST_REQUEST = new TestRequestBuilder().build();

    /**
     * Builds a TestRequest that corresponds to {@code TestBuilder.VALID_TEST_2} for testing
     */
    public static final TestRequest VALID_TEST_REQUEST_2 = new TestRequestBuilder().withTestName("test 2")
            .withOracle("WHERE").withDatabaseId(30L).withTimeout(-1).withNumTries(50).withRandomSeed(20)
            .withNumThreads(16).withMaxExpressionDepth(10).build();

    /**
     * Builds a TestRequest that corresponds to {@code TestBuilder.RUNNING_TEST} for testing
     */
    public static final TestRequest RUNNING_TEST_TEST_REQUEST = new TestRequestBuilder().withTestName("running test")
            .withOracle("WHERE").withDatabaseId(5L).withTimeout(-1).withNumTries(100).withRandomSeed(80)
            .withNumThreads(16).withMaxExpressionDepth(3).build();

    /**
     * Builds a TestRequest with invalid databaseId that does not correspond to any test
     */
    public static final TestRequest INVALID_DATABASEID_TEST_REQUEST = new TestRequestBuilder()
            .withTestName("no corresponding test").withOracle("NOREC").withDatabaseId(1000L).withTimeout(10)
            .withNumTries(100).withRandomSeed(82).withNumThreads(16).withMaxExpressionDepth(1).build();

}

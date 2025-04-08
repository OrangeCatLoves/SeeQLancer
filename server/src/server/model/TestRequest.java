package server.model;

/**
 * Represents a request to create a new test session with specified configuration parameters.
 */
public class TestRequest {

    public String testName;
    public String oracle;
    public Long databaseId;
    public int timeout;
    public int numTries;
    public int randomSeed;
    public int numThreads;
    public int maxExpressionDepth;

    /**
     * Constructs an empty TestRequest.
     */
    public TestRequest() {
    }

    /**
     * Constructs a TestRequest with the specified parameters.
     *
     * @param testName Name of the test.
     * @param oracle Oracle strategy to use.
     * @param databaseId ID of the database to test.
     * @param timeout Timeout value in seconds.
     * @param numTries Number of tries for the test.
     * @param randomSeed Random seed value.
     * @param numThreads Number of threads to use.
     * @param maxExpressionDepth Maximum depth for generated expressions.
     */
    public TestRequest(String testName, String oracle, Long databaseId, int timeout, int numTries,
                       int randomSeed, int numThreads, int maxExpressionDepth) {
        this.testName = testName;
        this.oracle = oracle;
        this.databaseId = databaseId;
        this.timeout = timeout;
        this.numTries = numTries;
        this.randomSeed = randomSeed;
        this.numThreads = numThreads;
        this.maxExpressionDepth = maxExpressionDepth;
    }

    /**
     * Returns the database ID for the test.
     *
     * @return Database ID.
     */
    public Long getDatabaseId() {
        return databaseId;
    }

    /**
     * Returns the name of the test.
     *
     * @return Test name.
     */
    public String getTestname() {
        return testName;
    }

    /**
     * Returns the oracle strategy to use.
     *
     * @return Oracle strategy.
     */
    public String getOracle() {
        return oracle;
    }

    /**
     * Returns the timeout value for the test.
     *
     * @return Timeout in seconds.
     */
    public int getTimeout() {
        return timeout;
    }

    /**
     * Returns the number of tries for the test.
     *
     * @return Number of tries.
     */
    public int getNumTries() {
        return numTries;
    }

    /**
     * Returns the random seed used for the test.
     *
     * @return Random seed value.
     */
    public int getRandomSeed() {
        return randomSeed;
    }

    /**
     * Returns the number of threads to use during the test.
     *
     * @return Number of threads.
     */
    public int getNumThreads() {
        return numThreads;
    }

    /**
     * Returns the maximum depth allowed for expression generation.
     *
     * @return Maximum expression depth.
     */
    public int getMaxExpressionDepth() {
        return maxExpressionDepth;
    }
}

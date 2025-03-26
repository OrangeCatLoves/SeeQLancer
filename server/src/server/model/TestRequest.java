package server.model;

public class TestRequest {
    public String testName;
    public String oracle;
    public Long databaseId;
    public int timeout;
    public int numTries;
    public int randomSeed;
    public int numThreads;

    public TestRequest() {
    }

    public TestRequest(String testName, String oracle, Long databaseId, int timeout, int numTries,
            int randomSeed,
            int numThreads) {
        this.testName = testName;
        this.oracle = oracle;
        this.databaseId = databaseId;
        this.timeout = timeout;
        this.numTries = numTries;
        this.randomSeed = randomSeed;
        this.numThreads = numThreads;
    }

    public Long getDatabaseId() {
        return databaseId;
    }

    public String getTestname() {
        return testName;
    }

    public String getOracle() {
        return oracle;
    }

    public int getTimeout() {
        return timeout;
    }

    public int getNumTries() {
        return numTries;
    }

    public int getRandomSeed() {
        return randomSeed;
    }

    public int getNumThreads() {
        return numThreads;
    }
}

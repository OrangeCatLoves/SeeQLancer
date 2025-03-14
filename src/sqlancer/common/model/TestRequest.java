package sqlancer.common.model;

public class TestRequest {
    public String testName;
    public String oracle;
    public String dbms;
    public int timeout;
    public int numTries;
    public int randomSeed;
    public int numThreads;

    public TestRequest() {
    }

    public TestRequest(String testName, String oracle, String dbms, int timeout, int numTries, int randomSeed,
            int numThreads) {
        this.testName = testName;
        this.oracle = oracle;
        this.dbms = dbms;
        this.timeout = timeout;
        this.numTries = numTries;
        this.randomSeed = randomSeed;
        this.numThreads = numThreads;
    }
}

package server.model;

public class TestRequest {
    public String testName;
    public String oracle; // 6
    public DatabaseRequest database; // 5
    public int timeout; // 4
    public int numTries; // 3
    public int randomSeed; // 2
    public int numThreads; // 1

    public TestRequest() {
    }

    public TestRequest(String testName, String oracle, DatabaseRequest database, int timeout, int numTries,
            int randomSeed,
            int numThreads) {
        this.testName = testName;
        this.oracle = oracle;
        this.database = database;
        this.timeout = timeout;
        this.numTries = numTries;
        this.randomSeed = randomSeed;
        this.numThreads = numThreads;
    }

    public DatabaseRequest getDatabase() {
        return database;
    }
}

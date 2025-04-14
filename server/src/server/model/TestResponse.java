package server.model;

import java.time.LocalDateTime;
import java.time.ZoneId;

/**
 * Represents the response object containing detailed information about a test session.
 */
public class TestResponse {

    public Long testId;
    public String testName;
    public Long startTime;
    public Long endTime;
    public TestStatus status;
    public long numSuccessfulActions;
    public long numUnsuccessfulActions;
    public long numBugs;
    public String oracle;
    public Database database;
    ZoneId systemZone = ZoneId.systemDefault();
    public int numThreads;
    public int timeoutSeconds;
    public int numTries;
    public int randomSeed;

    /**
     * Constructs a TestResponse based on the given Test entity.
     *
     * @param test Test entity to extract information from.
     */
    public TestResponse(Test test) {
        LocalDateTime endDateTime = test.getEndDateTime();
        this.testId = test.getTestId();
        this.testName = test.getTestName();
        this.startTime = test.getStartDateTime()
                .atZone(systemZone)
                .toInstant()
                .getEpochSecond();
        this.endTime = (endDateTime != null)
                ? endDateTime.atZone(systemZone).toInstant().getEpochSecond()
                : null;
        this.status = test.getStatus();
        this.numSuccessfulActions = test.getNumSuccessfulActions();
        this.numUnsuccessfulActions = test.getNumUnsuccessfulActions();
        this.numBugs = test.getBugs().size();
        this.oracle = test.getOracle();
        this.database = test.getDatabaseToTest();
        this.numThreads = test.getNumThreads();
        this.numTries = test.getNumTries();
        this.timeoutSeconds = test.getTimeout();
        this.randomSeed = test.getRandomSeed();
    }
}

package server.model;

import java.time.LocalDateTime;

public class TestResponse {
    public Long testId;
    public String testName;
    public LocalDateTime startTime;
    public LocalDateTime endTime;
    public TestStatus status;
    public long numSuccessfulActions;
    public long numUnsuccessfulActions;
    public long numBugs;
    public String oracle;
    public String dbms;

    public TestResponse(Test test) {
        this.testId = test.getTestId();
        this.testName = test.getTestName();
        this.startTime = test.getStartDateTime();
        this.endTime = test.getEndDateTime();
        this.status = test.getStatus();
        this.numSuccessfulActions = test.getNumSuccessfulActions();
        this.numUnsuccessfulActions = test.getNumUnsuccessfulActions();
        this.numBugs = test.getBugs().size();
        this.oracle = test.getOracle();
        this.dbms = test.getDatabaseToTest();
    }
}
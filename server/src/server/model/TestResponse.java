package server.model;

import java.time.LocalDateTime;
import java.time.ZoneOffset;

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
    public String dbms;

    public TestResponse(Test test) {
        LocalDateTime endDateTime = test.getEndDateTime();
        this.testId = test.getTestId();
        this.testName = test.getTestName();
        this.startTime = test.getStartDateTime().toEpochSecond(ZoneOffset.UTC);
        this.endTime = (endDateTime != null) ? endDateTime.toEpochSecond(ZoneOffset.UTC) : null;
        this.status = test.getStatus();
        this.numSuccessfulActions = test.getNumSuccessfulActions();
        this.numUnsuccessfulActions = test.getNumUnsuccessfulActions();
        this.numBugs = test.getBugs().size();
        this.oracle = test.getOracle();
        this.dbms = test.getDatabaseToTest();
    }
}
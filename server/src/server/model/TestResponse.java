package server.model;

import java.time.LocalDateTime;
import java.time.ZoneId;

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
    ZoneId systemZone = ZoneId.systemDefault();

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
        this.dbms = test.getDatabaseToTest();
    }
}
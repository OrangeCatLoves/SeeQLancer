package server.model;

import java.util.List;

public class BugResponse {
    public long bugId;
    public String bugTitle;
    public long testId;
    public String testTitle;
    public Boolean isActive;
    public Label label;
    public Severity severity;
    public TestResponse test;
    public List<String> queries;
    public String schema;
    public String stackTrace;

    public BugResponse(Bug bug) {
        this.bugId = bug.getBugId();
        this.bugTitle = bug.getBugName();
        this.testId = bug.getTest().getTestId();
        this.testTitle = bug.getTest().getTestName();
        this.isActive = bug.getStatus() == BugStatus.RESOLVED ? false : true;
        this.severity = bug.getSeverity();
        this.label = bug.getBugLabel();
        this.test = new TestResponse(bug.getTest());
        this.queries = bug.getQueries();
        this.stackTrace = bug.getStackTrace();
    }

    public BugResponse(Bug bug, boolean includeSchema) {
        this.bugId = bug.getBugId();
        this.bugTitle = bug.getBugName();
        this.testId = bug.getTest().getTestId();
        this.testTitle = bug.getTest().getTestName();
        this.isActive = bug.getStatus() == BugStatus.RESOLVED ? false : true;
        this.severity = bug.getSeverity();
        this.label = bug.getBugLabel();
        this.test = new TestResponse(bug.getTest());
        this.queries = bug.getQueries();
        this.stackTrace = bug.getStackTrace();
        this.schema = bug.getSchema();
    }
}

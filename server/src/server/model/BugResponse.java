package server.model;

import java.util.List;

public class BugResponse {
    public String bugId;
    public String bugTitle;
    public String testId;
    public String testTitle;
    public Boolean isActive;
    public Label label;
    public Severity severity;
    public TestResponse test;
    public List<String> queries;
    public String schema;
    public String stackTrace;

    public BugResponse(Bug bug) {
        this.bugId = bug.getBugId().toString();
        this.bugTitle = bug.getBugName();
        this.testId = bug.getTest().getTestId().toString();
        this.testTitle = bug.getTest().getTestName();
        this.isActive = bug.getStatus() == BugStatus.RESOLVED ? false : true;
        this.severity = bug.getSeverity();
        this.label = bug.getBugLabel();
        this.test = new TestResponse(bug.getTest());
    }

    public BugResponse(Bug bug, boolean includeStackTrace) {
        this.bugId = bug.getBugId().toString();
        this.bugTitle = bug.getBugName();
        this.testId = bug.getTest().getTestId().toString();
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

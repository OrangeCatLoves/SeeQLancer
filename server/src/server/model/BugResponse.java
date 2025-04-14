package server.model;

import java.util.List;

/**
 * Represents the response object containing detailed information about a bug.
 */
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

    /**
     * Constructs a BugResponse from the given Bug entity.
     *
     * @param bug Bug entity to extract information from.
     */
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

    /**
     * Constructs a BugResponse from the given Bug entity, optionally including
     * schema.
     *
     * @param bug           Bug entity to extract information from.
     * @param includeSchema Flag indicating whether to include all logged SQL
     *                      statements.
     */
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

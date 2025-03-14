package sqlancer.common.model;

public class BugResponse {
    public String bugId;
    public String bugTitle;
    public String testId;
    public String testTitle;
    public Boolean isActive;
    public Label label;
    public Severity severity;

    public BugResponse(Bug bug) {
        this.bugId = bug.getBugId().toString();
        this.bugTitle = bug.getBugName();
        this.testId = bug.getTest().getTestId().toString();
        this.testTitle = bug.getTest().getTestName();
        this.isActive = bug.getStatus() == BugStatus.RESOLVED ? false : true;
        this.severity = bug.getSeverity();
        this.label = bug.getBugLabel();
    }
}

package sqlancer.common.model;

public class BugResponse {
    public long bugId;
    public String bugTitle;
    public long testId;
    public String testTitle;
    public Boolean isActive;
    public Label label;
    public Severity severity;

    public BugResponse(Bug bug) {
        this.bugId = bug.getBugId();
        this.bugTitle = bug.getBugName();
        this.testId = bug.getTest().getTestId();
        this.testTitle = bug.getTest().getTestName();
        this.isActive = bug.getStatus() == BugStatusOld.RESOLVED ? false : true;
        this.severity = bug.getSeverity();
        this.label = bug.getBugLabel();
    }
}

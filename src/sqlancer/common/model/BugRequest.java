package sqlancer.common.model;

public class BugRequest {
    public String bugTitle;
    public Boolean isActive;
    public Label label;
    public String severity;

    public BugRequest() {
    }

    public BugRequest(String bugTitle, Boolean isActive, Label label, String severity) {
        this.bugTitle = bugTitle;
        this.isActive = isActive;
        this.label = label;
        this.severity = severity;
    }
}

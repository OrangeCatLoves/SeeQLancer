package sqlancer.common.model;

public class BugRequest {
    public String bugTitle;
    public Boolean isActive;
    public Long labelId;
    public String severity;

    public BugRequest() {
    }

    public BugRequest(String bugTitle, Boolean isActive, Long labelId, String severity) {
        this.bugTitle = bugTitle;
        this.isActive = isActive;
        this.labelId = labelId;
        this.severity = severity;
    }
}

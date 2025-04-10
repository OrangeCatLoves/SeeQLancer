package server.model;

/**
 * Represents a request to update or create a bug with specified attributes.
 */
public class BugRequest {

    public String bugTitle;
    public Boolean isActive;
    public Long labelId;
    public String severity;

    /**
     * Constructs an empty BugRequest.
     */
    public BugRequest() {
    }

    /**
     * Constructs a BugRequest with the specified attributes.
     *
     * @param bugTitle Title of the bug.
     * @param isActive Flag indicating if the bug is active.
     * @param labelId  ID of the label associated with the bug.
     * @param severity Severity level as a string.
     */
    public BugRequest(String bugTitle, Boolean isActive, Long labelId, String severity) {
        this.bugTitle = bugTitle;
        this.isActive = isActive;
        this.labelId = labelId;
        this.severity = severity;
    }
}

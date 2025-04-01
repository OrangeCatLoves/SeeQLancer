package sqlancer.common.model;

public class TestUpdate {
    private Long numSuccessfulActions;
    private Long numFailedActions;
    private Boolean isCompleted;

    // Constructors, Getters, and Setters
    public TestUpdate() {
    }

    public TestUpdate(Long numSuccessfulActions, Long numFailedActions, Boolean isCompleted) {
        this.numSuccessfulActions = numSuccessfulActions;
        this.numFailedActions = numFailedActions;
        this.isCompleted = isCompleted;
    }

    public Long getNumSuccessfulActions() {
        return numSuccessfulActions;
    }

    public void setNumSuccessfulActions(Long numSuccessfulActions) {
        this.numSuccessfulActions = numSuccessfulActions;
    }

    public Long getNumFailedActions() {
        return numFailedActions;
    }

    public void setNumFailedActions(Long numFailedActions) {
        this.numFailedActions = numFailedActions;
    }

    public Boolean getIsCompleted() {
        return isCompleted;
    }

    public void setIsCompleted(Boolean isCompleted) {
        this.isCompleted = isCompleted;
    }

    @Override
    public String toString() {
        return "TestUpdate [numSuccessfulActions=" + numSuccessfulActions + ", numFailedActions=" + numFailedActions
                + ", isCompleted=" + isCompleted + "]";
    }
}

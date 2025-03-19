package sqlancer.common.model;

public class Bug {
    private String stackTrace;
    private String schema;

    // Constructors, Getters, and Setters
    public Bug() {
    }

    public Bug(String stackTrace, String schema) {
        this.stackTrace = stackTrace;
        this.schema = schema;
    }

    public String getStackTrace() {
        return stackTrace;
    }

    public String getSchema() {
        return schema;
    }

    @Override
    public String toString() {
        return "Bug [stackTrace=" + stackTrace + ", schema=" + schema + "]";
    }
}

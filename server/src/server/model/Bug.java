package server.model;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import jakarta.persistence.Column;
import jakarta.persistence.Convert;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import server.converters.StringListConverter;

@Entity
@Table(name = "bug")
public class Bug {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY) // Auto-incrementing primary key
    private Long bugId;

    @Column
    private String bugName;

    @ManyToOne
    @JoinColumn(name = "test_id", nullable = false)
    @JsonIgnoreProperties("bugs")
    private Test test;

    @Enumerated(EnumType.STRING) // Saves ENUM as a string
    @Column(nullable = true)
    private Severity severity;

    @ManyToOne
    @JoinColumn(name = "label_id", nullable = true) // A bug can have a label or be null
    private Label bugLabel;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private BugStatus bugStatus;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String stackTrace;

    @Column
    private String time;

    @Column(nullable = false)
    private Long seedValue;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String schema;

    @Column(columnDefinition = "TEXT")
    @Convert(converter = StringListConverter.class)
    private List<String> queries;

    // Constructors, Getters, and Setters
    public Bug() {
    }

    public Bug(Test test, BugStatus bugStatus, String stackTrace, Long seedValue, String schema) {
        this.test = test;
        this.bugStatus = bugStatus;
        this.stackTrace = stackTrace;
        this.seedValue = seedValue;
        this.schema = schema;
    }

    public Long getBugId() {
        return bugId;
    }

    // Used for testing
    public void setBugId(Long bugId) {
        this.bugId = bugId;
    }

    public String getBugName() {
        return bugName;
    }

    public void setBugName(String bugName) {
        this.bugName = bugName;
    }

    public Test getTest() {
        return test;
    }

    public void setTest(Test test) {
        this.test = test;
    }

    public Severity getSeverity() {
        return severity;
    }

    public void setSeverity(Severity severity) {
        this.severity = severity;
    }

    public void setSeverity(String severity) {
        this.severity = (severity != null) ? Severity.valueOf(severity.toUpperCase()) : null;
    }

    public Label getBugLabel() {
        return bugLabel;
    }

    public void setBugLabel(Label label) {
        this.bugLabel = label;
    }

    public BugStatus getStatus() {
        return bugStatus;
    }

    public void setStatus(BugStatus bugStatus) {
        this.bugStatus = bugStatus;
    }

    public String getStackTrace() {
        return stackTrace;
    }

    public List<String> getQueries() {
        return queries;
    }

    public void setQueries(List<String> queries) {
        this.queries = queries;
    }

    public String getTime() {
        return time;
    }

    public void setTime(String time) {
        this.time = time;
    }

    public Long getSeedValue() {
        return seedValue;
    }

    public String getSchema() {
        return schema;
    }

    @Override
    public String toString() {
        return "Bug [bugId=" + bugId + ", bugName=" + bugName + ", test=" + test + ", severity=" + severity
                + ", bugLabel=" + bugLabel + ", status=" + bugStatus + ", stackTrace=" + stackTrace + ", time=" + time
                + ", seedValue=" + seedValue + ", schema=" + schema + "]";
    }
}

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

/**
 * Represents a bug report generated during a test session.
 */
@Entity
@Table(name = "bug")
public class Bug {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long bugId;

    @Column
    private String bugName;

    @ManyToOne
    @JoinColumn(name = "test_id", nullable = false)
    @JsonIgnoreProperties("bugs")
    private Test test;

    @Enumerated(EnumType.STRING)
    @Column(nullable = true)
    private Severity severity;

    @ManyToOne
    @JoinColumn(name = "label_id", nullable = true)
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

    /**
     * Constructs an empty Bug.
     */
    public Bug() {
    }

    /**
     * Constructs a Bug with essential information.
     *
     * @param test       Test session associated with the bug.
     * @param bugStatus  Status of the bug.
     * @param stackTrace Stack trace describing the bug.
     * @param seedValue  Random seed used during testing.
     * @param schema     Database schema at bug occurrence.
     */
    public Bug(Test test, BugStatus bugStatus, String stackTrace, Long seedValue, String schema) {
        this.test = test;
        this.bugStatus = bugStatus;
        this.stackTrace = stackTrace;
        this.seedValue = seedValue;
        this.schema = schema;
    }

    /**
     * Returns the unique identifier of the bug.
     *
     * @return Bug ID.
     */
    public Long getBugId() {
        return bugId;
    }

    /**
     * Sets the unique identifier of the bug.
     *
     * @param bugId Bug ID to set.
     */
    public void setBugId(Long bugId) {
        this.bugId = bugId;
    }

    /**
     * Returns the name of the bug.
     *
     * @return Bug name.
     */
    public String getBugName() {
        return bugName;
    }

    /**
     * Sets the name of the bug.
     *
     * @param bugName Bug name to set.
     */
    public void setBugName(String bugName) {
        this.bugName = bugName;
    }

    /**
     * Returns the associated test session.
     *
     * @return Test session.
     */
    public Test getTest() {
        return test;
    }

    /**
     * Sets the associated test session.
     *
     * @param test Test session to set.
     */
    public void setTest(Test test) {
        this.test = test;
    }

    /**
     * Returns the severity of the bug.
     *
     * @return Severity level.
     */
    public Severity getSeverity() {
        return severity;
    }

    /**
     * Sets the severity of the bug.
     *
     * @param severity Severity level to set.
     */
    public void setSeverity(Severity severity) {
        this.severity = severity;
    }

    /**
     * Sets the severity of the bug based on a string.
     *
     * @param severity Severity value as a string.
     */
    public void setSeverity(String severity) {
        this.severity = (severity != null) ? Severity.valueOf(severity.toUpperCase()) : null;
    }

    /**
     * Returns the label associated with the bug.
     *
     * @return Bug label.
     */
    public Label getBugLabel() {
        return bugLabel;
    }

    /**
     * Sets the label associated with the bug.
     *
     * @param label Bug label to set.
     */
    public void setBugLabel(Label label) {
        this.bugLabel = label;
    }

    /**
     * Returns the current status of the bug.
     *
     * @return Bug status.
     */
    public BugStatus getStatus() {
        return bugStatus;
    }

    /**
     * Sets the current status of the bug.
     *
     * @param bugStatus Status to set.
     */
    public void setStatus(BugStatus bugStatus) {
        this.bugStatus = bugStatus;
    }

    /**
     * Returns the stack trace describing the bug.
     *
     * @return Stack trace.
     */
    public String getStackTrace() {
        return stackTrace;
    }

    /**
     * Returns the list of queries associated with the bug.
     *
     * @return List of queries.
     */
    public List<String> getQueries() {
        return queries;
    }

    /**
     * Sets the list of queries associated with the bug.
     *
     * @param queries List of queries to set.
     */
    public void setQueries(List<String> queries) {
        this.queries = queries;
    }

    /**
     * Returns the time when the bug occurred.
     *
     * @return Time string.
     */
    public String getTime() {
        return time;
    }

    /**
     * Sets the time when the bug occurred.
     *
     * @param time Time string to set.
     */
    public void setTime(String time) {
        this.time = time;
    }

    /**
     * Returns the seed value used during the test.
     *
     * @return Seed value.
     */
    public Long getSeedValue() {
        return seedValue;
    }

    /**
     * Returns the database schema at the time of the bug.
     *
     * @return Database schema.
     */
    public String getSchema() {
        return schema;
    }

    /**
     * Returns a string representation of the bug.
     *
     * @return String describing the bug.
     */
    @Override
    public String toString() {
        return "Bug [bugId=" + bugId + ", bugName=" + bugName + ", test=" + test + ", severity=" + severity
                + ", bugLabel=" + bugLabel + ", status=" + bugStatus + ", stackTrace=" + stackTrace + ", time=" + time
                + ", seedValue=" + seedValue + ", schema=" + schema + "]";
    }
}

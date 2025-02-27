package sqlancer.common.model;

import org.apache.arrow.driver.jdbc.shaded.org.bouncycastle.util.test.TestResult;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.Lob;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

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
    private Test test;

    @Enumerated(EnumType.STRING) // Saves ENUM as a string
    @Column
    private Severity severity;

    @Column
    private String bugLabel;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Status status;

    @Lob
    @Column(columnDefinition = "TEXT", nullable = false)
    private String stackTrace;

    @Column
    private String time;

    @Column(nullable = false)
    private Long seedValue;

    @Lob
    @Column(columnDefinition = "TEXT", nullable = false)
    private String schema;

    // Constructors, Getters, and Setters
    public Bug() {
    }

    public Bug(Test test, Status status, String stackTrace, Long seedValue, String schema) {
        this.test = test;
        this.status = status;
        this.stackTrace = stackTrace;
        this.seedValue = seedValue;
        this.schema = schema;
    }

    public Long getBugId() {
        return bugId;
    }

    public String getBugName() {
        return bugName;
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

    public String getBugLabel() {
        return bugLabel;
    }

    public Status getStatus() {
        return status;
    }

    public String getStackTrace() {
        return stackTrace;
    }

    public String getTime() {
        return time;
    }

    public Long getSeedValue() {
        return seedValue;
    }

    public String getSchema() {
        return schema;
    }
}

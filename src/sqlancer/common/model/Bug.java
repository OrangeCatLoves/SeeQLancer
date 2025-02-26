package sqlancer.common.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Getter;

@Entity
@Table(name = "bug")
public class Bug {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY) // Auto-incrementing primary key
    private Long bugId;

    @Getter
    @Column
    private String bugName;

    @Getter
    @Column(nullable = false)
    private Long testId;

    @Getter
    @Column
    private String testName;

    @Getter
    @Enumerated(EnumType.STRING) // Saves ENUM as a string
    @Column
    private Severity severity;

    @Getter
    @Column
    private String bugLabel;

    @Getter
    @Enumerated(EnumType.STRING)
    @Column
    private Status status;

    @Getter
    @Column(nullable = false)
    private String stackTrace;

    @Getter
    @Column(nullable = false)
    private String time;

    @Getter
    @Column(nullable = false)
    private Long seedValue;

    @Getter
    @Column(nullable = false)
    private String schema;

    // Constructors, Getters, and Setters
    public Bug() {
    }

    public Bug(String stackTrace, String time, Long seedValue, String schema) {
        this.stackTrace = stackTrace;
        this.time = time;
        this.seedValue = seedValue;
        this.schema = schema;
    }

    public Long getBugId() {
        return bugId;
    }

}

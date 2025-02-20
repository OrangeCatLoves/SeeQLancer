package sqlancer.common.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "bug")
public class Bug {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY) // Auto-incrementing primary key
    private Long id;

    @Enumerated(EnumType.STRING) // Saves ENUM as a string
    @Column(nullable = false)
    private Severity severity;

    @Column(nullable = false)
    private String bugName;

    @Column(nullable = false)
    private String bugCategory;

    @Column(columnDefinition = "TEXT", nullable = false) // Store long queries
    private String queryToReproduce;

    @Column(nullable = false)
    private int numberOfReports;

    // Constructors, Getters, and Setters
    public Bug() {
    }

    public Bug(Severity severity, String bugName, String bugCategory, String queryToReproduce, int numberOfReports) {
        this.severity = severity;
        this.bugName = bugName;
        this.bugCategory = bugCategory;
        this.queryToReproduce = queryToReproduce;
        this.numberOfReports = numberOfReports;
    }

    public Long getId() {
        return id;
    }

    public Severity getSeverity() {
        return severity;
    }

    public String getBugName() {
        return bugName;
    }

    public String getBugCategory() {
        return bugCategory;
    }

    public String getQueryToReproduce() {
        return queryToReproduce;
    }

    public int getNumberOfReports() {
        return numberOfReports;
    }
}

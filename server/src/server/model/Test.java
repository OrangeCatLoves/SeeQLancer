package server.model;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;

@Entity
@Table(name = "tests")
public class Test {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long testId;

    @Column
    private String testName;

    @Column(nullable = false)
    private LocalDateTime startDateTime;

    @Column
    private LocalDateTime endDateTime;

    @Column
    private String oracle;

    @Column
    private String databaseToTest;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private TestStatus status;

    @Column
    private long numSuccessfulActions;

    @Column
    private long numUnsuccessfulActions;

    @OneToMany(mappedBy = "test", cascade = CascadeType.ALL)
    @JsonIgnoreProperties("test")
    private List<Bug> bugs = new ArrayList<>();

    public Test() {
    }

    public Test(String testName, String oracle, String databaseToTest) {
        this.testName = testName;
        this.startDateTime = LocalDateTime.now();
        this.oracle = oracle;
        this.databaseToTest = databaseToTest;
        this.status = TestStatus.IN_PROGRESS;
        numSuccessfulActions = 0;
        numUnsuccessfulActions = 0;
    }

    public Test(LocalDateTime startDateTime) {
        this.startDateTime = startDateTime;
        this.status = TestStatus.IN_PROGRESS;
    }

    public Long getTestId() {
        return testId;
    }

    public String getTestName() {
        return testName;
    }

    public LocalDateTime getStartDateTime() {
        return startDateTime;
    }

    public LocalDateTime getEndDateTime() {
        return endDateTime;
    }

    public String getOracle() {
        return oracle;
    }

    public String getDatabaseToTest() {
        return databaseToTest;
    }

    public TestStatus getStatus() {
        return status;
    }

    public long getNumSuccessfulActions() {
        return numSuccessfulActions;
    }

    public long getNumUnsuccessfulActions() {
        return numUnsuccessfulActions;
    }

    public List<Bug> getBugs() {
        return bugs;
    }

    public void setEndDateTime(LocalDateTime endDateTime) {
        this.endDateTime = endDateTime;
    }

    public void setStatus(TestStatus status) {
        this.status = status;
    }

    public void setNumSuccessfulActions(long numSuccessfulActions) {
        this.numSuccessfulActions = numSuccessfulActions;
    }

    public void setNumUnsuccessfulActions(long numUnsuccessfulActions) {
        this.numUnsuccessfulActions = numUnsuccessfulActions;
    }

    public void setDatabaseToTest(String databaseToTest) {
        this.databaseToTest = databaseToTest;
    }

    public void incrementNumSuccessfulActions() {
        this.numSuccessfulActions++;
    }

    public void incrementNumUnsuccessfulActions() {
        this.numUnsuccessfulActions++;
    }

    public void addBug(Bug bug) {
        bugs.add(bug);
        bug.setTest(this);
    }

    @Override
    public String toString() {
        return "Test [testId=" + testId + ", testName=" + testName + ", startDateTime=" + startDateTime + "]";
    }
}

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
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;

/**
 * Represents a test session containing test metadata, configuration, and results.
 */
@Entity
@Table(name = "tests")
public class Test {

    /** Unique identifier for this test */
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long testId;

    /** Name of the test */
    @Column
    private String testName;

    /** Start date and time of the test */
    @Column(nullable = false)
    private LocalDateTime startDateTime;

    /** End date and time of the test */
    @Column
    private LocalDateTime endDateTime;

    /** Oracle strategy used during the test */
    @Column
    private String oracle;

    /** Database under test */
    @ManyToOne
    @JoinColumn(name = "database_id", nullable = true)
    private Database databaseToTest;

    /** Timeout value for the test in seconds */
    @Column
    private int timeout;

    /** Number of tries for the test execution */
    @Column
    private int numTries;

    /** Random seed used for test generation */
    @Column
    private int randomSeed;

    /** Number of threads used during the test */
    @Column
    private int numThreads;

    /** Current status of the test */
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private TestStatus status;

    /** Number of successful actions during the test */
    @Column
    private long numSuccessfulActions;

    /** Number of unsuccessful actions during the test */
    @Column
    private long numUnsuccessfulActions;

    /** Maximum allowed depth for expression generation */
    @Column
    private int maxExpressionDepth;

    /** List of bugs found during the test */
    @OneToMany(mappedBy = "test", cascade = CascadeType.ALL)
    @JsonIgnoreProperties("test")
    private List<Bug> bugs = new ArrayList<>();

    /**
     * Constructs an empty Test.
     */
    public Test() {
    }

    /**
     * Constructs a Test with the specified configuration and initializes values.
     *
     * @param testName Name of the test.
     * @param oracle Oracle strategy used during testing.
     * @param timeout Timeout value in seconds.
     * @param numTries Number of tries for the test execution.
     * @param randomSeed Random seed for reproducibility.
     * @param numThreads Number of threads used.
     * @param maxExpressionDepth Maximum allowed depth of generated expressions.
     * @param databaseToTest Database instance under test.
     */
    public Test(String testName, String oracle, int timeout, int numTries, int randomSeed,
                int numThreads, int maxExpressionDepth, Database databaseToTest) {
        this.testName = testName;
        this.startDateTime = LocalDateTime.now();
        this.oracle = oracle;
        this.databaseToTest = databaseToTest;
        this.status = TestStatus.IN_PROGRESS;
        this.timeout = timeout;
        this.numTries = numTries;
        this.randomSeed = randomSeed;
        this.numThreads = numThreads;
        this.maxExpressionDepth = maxExpressionDepth;
        numSuccessfulActions = 0;
        numUnsuccessfulActions = 0;
    }

    /**
     * Returns the unique identifier of the test.
     *
     * @return Test identifier.
     */
    public Long getTestId() {
        return testId;
    }

    /**
     * Sets the test identifier.
     *
     * @param testId Test identifier to set.
     */
    public void setTestId(Long testId) {
        this.testId = testId;
    }

    /**
     * Returns the name of the test.
     *
     * @return Test name.
     */
    public String getTestName() {
        return testName;
    }

    /**
     * Returns the start date and time of the test.
     *
     * @return Start date and time.
     */
    public LocalDateTime getStartDateTime() {
        return startDateTime;
    }

    /**
     * Returns the end date and time of the test.
     *
     * @return End date and time.
     */
    public LocalDateTime getEndDateTime() {
        return endDateTime;
    }

    /**
     * Returns the oracle used in the test.
     *
     * @return Oracle strategy.
     */
    public String getOracle() {
        return oracle;
    }

    /**
     * Returns the database under test.
     *
     * @return Database instance.
     */
    public Database getDatabaseToTest() {
        return databaseToTest;
    }

    /**
     * Returns the current status of the test.
     *
     * @return Test status.
     */
    public TestStatus getStatus() {
        return status;
    }

    /**
     * Returns the number of successful actions.
     *
     * @return Number of successful actions.
     */
    public long getNumSuccessfulActions() {
        return numSuccessfulActions;
    }

    /**
     * Returns the number of unsuccessful actions.
     *
     * @return Number of unsuccessful actions.
     */
    public long getNumUnsuccessfulActions() {
        return numUnsuccessfulActions;
    }

    /**
     * Returns the list of bugs found during the test.
     *
     * @return List of bugs.
     */
    public List<Bug> getBugs() {
        return bugs;
    }

    /**
     * Returns the timeout value for the test.
     *
     * @return Timeout in seconds.
     */
    public int getTimeout() {
        return timeout;
    }

    /**
     * Returns the number of tries for the test.
     *
     * @return Number of tries.
     */
    public int getNumTries() {
        return numTries;
    }

    /**
     * Returns the random seed used during the test.
     *
     * @return Random seed value.
     */
    public int getRandomSeed() {
        return randomSeed;
    }

    /**
     * Returns the number of threads used in the test.
     *
     * @return Number of threads.
     */
    public int getNumThreads() {
        return numThreads;
    }

    /**
     * Returns the maximum depth allowed for expression generation.
     *
     * @return Maximum expression depth.
     */
    public int getMaxExpressionDepth() {
        return maxExpressionDepth;
    }

    /**
     * Sets the start date and time of the test.
     *
     * @param startDateTime Start date and time to set.
     */
    public void setStartDateTime(LocalDateTime startDateTime) {
        this.startDateTime = startDateTime;
    }

    /**
     * Sets the end date and time of the test.
     *
     * @param endDateTime End date and time to set.
     */
    public void setEndDateTime(LocalDateTime endDateTime) {
        this.endDateTime = endDateTime;
    }

    /**
     * Sets the test status.
     *
     * @param status Status to set.
     */
    public void setStatus(TestStatus status) {
        this.status = status;
    }

    /**
     * Sets the number of successful actions.
     *
     * @param numSuccessfulActions Number of successful actions to set.
     */
    public void setNumSuccessfulActions(long numSuccessfulActions) {
        this.numSuccessfulActions = numSuccessfulActions;
    }

    /**
     * Sets the number of unsuccessful actions.
     *
     * @param numUnsuccessfulActions Number of unsuccessful actions to set.
     */
    public void setNumUnsuccessfulActions(long numUnsuccessfulActions) {
        this.numUnsuccessfulActions = numUnsuccessfulActions;
    }

    /**
     * Sets the database to be tested.
     *
     * @param databaseToTest Database instance to set.
     */
    public void setDatabaseToTest(Database databaseToTest) {
        this.databaseToTest = databaseToTest;
    }

    /**
     * Increments the number of successful actions by one.
     */
    public void incrementNumSuccessfulActions() {
        this.numSuccessfulActions++;
    }

    /**
     * Increments the number of unsuccessful actions by one.
     */
    public void incrementNumUnsuccessfulActions() {
        this.numUnsuccessfulActions++;
    }

    /**
     * Adds a bug to the list of found bugs and sets its corresponding test.
     *
     * @param bug Bug to add.
     */
    public void addBug(Bug bug) {
        bugs.add(bug);
        bug.setTest(this);
    }

    /**
     * Returns a string representation of the test.
     *
     * @return String describing the test.
     */
    @Override
    public String toString() {
        return "Test [testId=" + testId +
                ", testName=" + testName +
                ", oracle=" + oracle +
                ", dbms=" + getDatabaseToTest().toString() +
                ", status=" + status +
                ", startDateTime=" + startDateTime +
                ", endDateTime=" + endDateTime +
                ", timeout=" + timeout +
                ", numTries=" + numTries +
                ", randomSeed=" + randomSeed +
                ", numThreads=" + numThreads +
                ", maxExpressionDepth=" + maxExpressionDepth +
                ", numSuccessfulActions=" + numSuccessfulActions +
                ", numUnsuccessfulActions=" + numUnsuccessfulActions +
                "]";
    }

}

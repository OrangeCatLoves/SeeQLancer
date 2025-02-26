package sqlancer.common.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "tests")
public class Test {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long testId;

    @Column
    private String testName;

    @Column(nullable = false)
    private long startTime;

    public Test() {
    }

    public Test(long startTime) {
        this.startTime = startTime;
    }

    public Long getTestId() {
        return testId;
    }

    public String getTestName() {
        return testName;
    }

    public long getStartTime() {
        return startTime;
    }
}

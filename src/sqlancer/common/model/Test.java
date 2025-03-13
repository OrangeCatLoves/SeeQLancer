package sqlancer.common.model;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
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

    @Column(nullable = true)
    private LocalDateTime endDateTime;

    @OneToMany(mappedBy = "test", cascade = CascadeType.ALL)
    private List<Bug> bugs = new ArrayList<>();

    public Test() {
    }

    public Test(LocalDateTime startDateTime) {
        this.startDateTime = startDateTime;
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
    
    public void setEndDateTime(LocalDateTime endDateTime) {
        this.endDateTime = endDateTime;
    }

    public List<Bug> getBugs() {
        return bugs;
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

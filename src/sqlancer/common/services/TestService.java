package sqlancer.common.services;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import jakarta.transaction.Transactional;
import sqlancer.common.model.Test;
import sqlancer.common.model.TestRequest;
import sqlancer.common.repository.TestRepository;
@Service
public class TestService {

    @Autowired
    private TestRepository testRepository;

    @Transactional
    public Test createNewTestSession() {
        System.out.println("[DEBUG] Creating new test session");
        Test session = new Test(LocalDateTime.now());
        return testRepository.save(session);
    }

    @Transactional
    public Test createNewTestSession(TestRequest testRequest) {
        System.out.println("[DEBUG] Creating new test session");
        // Command generated here is => java -jar sqlancer-2.0.0.jar --num-threads 4 sqlite3 --oracle NoREC
        String command = CommandBuilder.buildCommand(testRequest);
        // Run another SQLancer instance with the generated command
        Test session = new Test(LocalDateTime.now());
        return testRepository.save(session);
    }

    @Transactional
    public Test updateTestSession(Test session) {
        System.out.println("[DEBUG] Updating test session");
        return testRepository.save(session);
    }

    public List<Test> getAllTests() {
        return testRepository.findAll();
    }

    public Test stopTest(Long testId) {
        Test test = testRepository.findById(testId)
                .orElseThrow(() -> new IllegalArgumentException("Test not found: " + testId));
        // If the test is still running (endDateTime is null), stop it.
        if (test.getEndDateTime() == null) {
            test.setEndDateTime(LocalDateTime.now());
            test = testRepository.save(test);
        }
        return test;
    }

    @Transactional
    public void deleteTest(Long testId) {
        Test test = testRepository.findById(testId)
                .orElseThrow(() -> new IllegalArgumentException("Test not found: " + testId));
        // Stop the test if not stopped already.
        if (test.getEndDateTime() == null) {
            stopTest(testId);
        }
        // Deleting the test must delete its bugs.
        testRepository.delete(test);
    }
}

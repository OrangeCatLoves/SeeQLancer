package server.services;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import jakarta.transaction.Transactional;
import server.model.Test;
import server.model.TestRequest;
import server.model.TestResponse;
import server.model.TestStatus;
import server.repository.TestRepository;
import server.CommandBuilder;
import server.Main;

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
        if (Main.currentTest != null) {
            throw new IllegalStateException("Cannot create a new test when an existing one is running!");
        }
        System.out.println("[DEBUG] Creating new test session");
        String[] command = CommandBuilder.buildCommand(testRequest);
        Test session = new Test(testRequest.testName, testRequest.oracle, testRequest.getDatabase().getDbmsName());
        Main.currentTest = testRepository.save(session);
        Main.seed = testRequest.randomSeed;
        Main.sqlancer.start(command);
        return Main.currentTest;
    }

    @Transactional
    public Test updateTestSession(Test session) {
        System.out.println("[DEBUG] Updating test session");
        return testRepository.save(session);
    }

    public List<TestResponse> getAllTests() {
        // map the Test into a TestResponse,
        // since API expects numBugs instead of List<Bug>
        return testRepository.findAll()
                .stream()
                .map(TestResponse::new)
                .collect(Collectors.toList());
    }

    public Test stopTest(Long testId, TestStatus testStatus) {
        Main.sqlancer.stop();
        Test test = testRepository.findById(testId)
                .orElseThrow(() -> new IllegalArgumentException("Test not found: " + testId));
        // If the test is still running (endDateTime is null), stop it.
        if (test.getEndDateTime() == null) {
            test.setEndDateTime(LocalDateTime.now());
            test.setStatus(testStatus);
            test = testRepository.save(test);
        }
        return test;
    }

    @Transactional
    public void deleteTest(Long testId) {
        Test test = testRepository.findById(testId)
                .orElseThrow(() -> new IllegalArgumentException("Test not found: " + testId));
        // Stop the test if not stopped already.
        if (test.getEndDateTime() == null || Main.currentTest != null) {
            stopTest(testId, TestStatus.COMPLETED);
        }
        // Deleting the test must delete its bugs.
        testRepository.delete(test);
    }
}

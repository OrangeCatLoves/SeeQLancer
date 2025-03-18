package server.services;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import jakarta.transaction.Transactional;
import server.model.Test;
import server.model.TestRequest;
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
        System.out.println("[DEBUG] Creating new test session");
        String[] command = CommandBuilder.buildCommand(testRequest);
        Test session = new Test(testRequest.testName, testRequest.oracle, testRequest.dbms);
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

        Main.sqlancer.stop();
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

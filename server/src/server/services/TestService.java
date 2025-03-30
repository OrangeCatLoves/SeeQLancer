package server.services;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import jakarta.transaction.Transactional;
import server.model.Database;
import server.model.Test;
import server.model.TestRequest;
import server.model.TestResponse;
import server.model.TestStatus;
import server.repository.DatabaseRepository;
import server.repository.TestRepository;
import server.CommandBuilder;
import server.Main;

@Service
public class TestService {

    @Autowired
    private TestRepository testRepository;

    @Autowired
    private DatabaseRepository databaseRepository;

    @Transactional
    public Test createNewTestSession(TestRequest testRequest) {
        if (Main.currentTest != null) {
            stopTest(Main.currentTest.getTestId(), TestStatus.COMPLETED);
        }
        System.out.println("[DEBUG] Creating new test session");
        Test session;
        if (testRequest.getDatabaseId() == -1) { // use default database (DuckDB in our case)
            session = new Test(testRequest.getTestname(), testRequest.getOracle(), testRequest.getTimeout(),
                    testRequest.getNumTries(),
                    testRequest.getRandomSeed(), testRequest.getNumThreads());
        } else {
            // search for the corresponding saved database
            Database database = databaseRepository.findById(testRequest.getDatabaseId())
                    .orElseThrow(() -> new IllegalArgumentException(
                            "Database ID not found: " + testRequest.getDatabaseId()));
            session = new Test(testRequest.getTestname(), testRequest.getOracle(),
                    testRequest.getTimeout(), testRequest.getNumTries(),
                    testRequest.getRandomSeed(), testRequest.getNumThreads(), database);
        }
        Main.currentTest = testRepository.save(session);
        Main.seed = testRequest.randomSeed;
        String[] command = CommandBuilder.buildCommand(session);
        Main.sqlancer.start(command);
        return Main.currentTest;
    }

    @Transactional
    public void updateNumActions(long numSuccessfulActions, long numUnsuccessfulActions) {
        System.out.println("[DEBUG] Updating test session...");
        Main.currentTest.setNumSuccessfulActions(numSuccessfulActions);
        Main.currentTest.setNumUnsuccessfulActions(numUnsuccessfulActions);
        testRepository.save(Main.currentTest);
    }

    public List<TestResponse> getAllTests() {
        // map the Test into a TestResponse,
        // since API expects numBugs instead of List<Bug>
        return testRepository.findAll()
                .stream()
                .map(TestResponse::new)
                .collect(Collectors.toList());
    }

    public Test startTest(Long testId) {
        if (Main.currentTest != null) {
            stopTest(Main.currentTest.getTestId(), TestStatus.COMPLETED);
        }
        Test test = testRepository.findById(testId)
                .orElseThrow(() -> new IllegalArgumentException("Test ID not found: " + testId));
        System.out.println("[DEBUG] Starting test with ID " + testId);
        test.setStartDateTime(LocalDateTime.now());
        test.setEndDateTime(null);
        test.setStatus(TestStatus.IN_PROGRESS);
        test.setNumSuccessfulActions(0);
        test.setNumUnsuccessfulActions(0);
        String[] command = CommandBuilder.buildCommand(test);
        Main.currentTest = testRepository.save(test);
        Main.seed = test.getRandomSeed();
        Main.sqlancer.start(command);
        return Main.currentTest;
    }

    public void stopTest(Long testId, TestStatus testStatus) {
        Main.sqlancer.stop();
        Optional<Test> optionalTest = testRepository.findById(testId);
        if (optionalTest.isEmpty()) {
            return;
        }
        Test test = optionalTest.get();
        if (test.getEndDateTime() == null) {
            test.setEndDateTime(LocalDateTime.now());
            test.setStatus(testStatus);
            testRepository.save(test);
        }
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

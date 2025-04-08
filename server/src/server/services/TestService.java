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

/**
 * Service class that handles creation, management, and deletion of test sessions.
 */
@Service
public class TestService {

    @Autowired
    private TestRepository testRepository;

    @Autowired
    private DatabaseRepository databaseRepository;

    /**
     * Creates and starts a new test session based on the provided request.
     * If a test session is already running, it will be stopped.
     *
     * @param testRequest Request containing configuration for the new test.
     * @return Newly created and started test session.
     */
    @Transactional
    public Test createNewTestSession(TestRequest testRequest) {
        if (Main.currentTest != null) {
            stopTest(Main.currentTest.getTestId(), TestStatus.COMPLETED);
        }

        System.out.println("[DEBUG] Creating new test session");
        Database database = resolveDatabase(testRequest.getDatabaseId());

        Test newTest = new Test(
                testRequest.getTestname(),
                testRequest.getOracle(),
                testRequest.getTimeout(),
                testRequest.getNumTries(),
                testRequest.getRandomSeed(),
                testRequest.getNumThreads(),
                testRequest.getMaxExpressionDepth(),
                database);

        Main.currentTest = testRepository.save(newTest);
        Main.seed = testRequest.getRandomSeed();
        String[] command = CommandBuilder.buildCommand(Main.currentTest);
        Main.sqlancer.start(command);
        return Main.currentTest;
    }

    /**
     * Resolves the Database entity based on the provided database ID.
     * Supports default databases when special ID values are used.
     *
     * @param databaseId ID of the database to resolve.
     * @return Resolved Database entity.
     * @throws IllegalStateException If a default database is not found.
     * @throws IllegalArgumentException If the database ID does not exist.
     */
    private Database resolveDatabase(long databaseId) {
        // TODO: Replace magic numbers with constants or enums
        if (databaseId == -1L) {
            return databaseRepository.findByTitle("Default DuckDB")
                    .orElseThrow(() -> new IllegalStateException("Default DuckDB not found in database"));
        } else if (databaseId == -2L) {
            return databaseRepository.findByTitle("Default SQLite")
                    .orElseThrow(() -> new IllegalStateException("Default SQLite not found in database"));
        } else {
            return databaseRepository.findById(databaseId)
                    .orElseThrow(() -> new IllegalArgumentException("Database ID not found: " + databaseId));
        }
    }

    /**
     * Updates the number of successful and unsuccessful actions for the current test session.
     *
     * @param numSuccessfulActions Updated number of successful actions.
     * @param numUnsuccessfulActions Updated number of unsuccessful actions.
     */
    @Transactional
    public void updateNumActions(long numSuccessfulActions, long numUnsuccessfulActions) {
        System.out.println("[DEBUG] Updating test session...");
        Main.currentTest.setNumSuccessfulActions(numSuccessfulActions);
        Main.currentTest.setNumUnsuccessfulActions(numUnsuccessfulActions);
        testRepository.save(Main.currentTest);
    }

    /**
     * Retrieves all test sessions in the system.
     *
     * @return List of test responses, with bug counts summarized.
     */
    public List<TestResponse> getAllTests() {
        return testRepository.findAll()
                .stream()
                .map(TestResponse::new)
                .collect(Collectors.toList());
    }

    /**
     * Starts an existing test session by ID.
     * If a test session is already running, it will be stopped.
     *
     * @param testId ID of the test session to start.
     * @return Started test session.
     * @throws IllegalArgumentException If the test ID does not exist.
     */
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

    /**
     * Stops the specified test session if it is running.
     * Updates the end date and status if necessary.
     *
     * @param testId ID of the test session to stop.
     * @param testStatus Final status to set for the test session.
     */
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

    /**
     * Deletes the specified test session and its associated bugs.
     * Stops the test if it is still running.
     *
     * @param testId ID of the test session to delete.
     * @throws IllegalArgumentException If the test ID does not exist.
     */
    @Transactional
    public void deleteTest(Long testId) {
        Test test = testRepository.findById(testId)
                .orElseThrow(() -> new IllegalArgumentException("Test not found: " + testId));
        if (test.getEndDateTime() == null || Main.currentTest != null) {
            stopTest(testId, TestStatus.COMPLETED);
        }
        testRepository.delete(test);
    }
}

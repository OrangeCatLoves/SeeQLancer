package server.services;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.doNothing;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.spy;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import java.util.Arrays;
import java.util.List;
import java.util.Optional;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import jakarta.transaction.Transactional;
import server.Main;
import server.SQLancer;
import server.model.Database;
import server.model.TestRequest;
import server.model.TestResponse;
import server.model.TestStatus;
import server.repository.DatabaseRepository;
import server.repository.TestRepository;
import testutil.DatabaseBuilder;
import testutil.TestBuilder;
import testutil.TestRequestBuilder;

@ExtendWith(MockitoExtension.class)
public class TestTestService {

    @Mock
    private TestRepository testRepository;

    @Mock
    private DatabaseRepository databaseRepository;

    @InjectMocks
    private TestService testService;

    /**
     * Dummy SQLancer implementation
     */
    public class DummySqlancer extends SQLancer {
        public DummySqlancer () {
            super("", null);
        }

        @Override
        public void start(String[] args) {
            // do nothing - prevent starting the actual process
            System.out.println("[DUMMY] Sqlancer.start() called with arguments: " + String.join(" " + args));
        }

        @Override
        public void stop() {
            // do nothing - prevent stopping a non-existent process
            System.out.println("[DUMMY] Sqlancer.stop() called");
        }
    }

    @BeforeEach
    public void setUp() {
        Main.currentTest = null;
        Main.seed = 14;
        Main.sqlancer = new DummySqlancer();
    }

    @Test
    public void testCreateNewTestSession_NoCurrentTest() {
        // Prepare a dummy Database
        Database dummyDb = DatabaseBuilder.DEFAULT_DATABASE;

        // Setup TestRequest
        TestRequest testRequest = TestRequestBuilder.DEFAULT_TEST_REQUEST;

        // When resolveDatabase is called, it will look up the database using findById
        when(databaseRepository.findById(dummyDb.getDatabaseId())).thenReturn(Optional.of(dummyDb));

        // Prepare a dummy Test object that would be returned upon saving
        server.model.Test test = TestBuilder.DEFAULT_TEST;
        when(testRepository.save(any(server.model.Test.class))).thenReturn(test);

        server.model.Test result = testService.createNewTestSession(testRequest);

        // Verify result and side effects
        assertNotNull(result, "Result should not be null");
        assertEquals("default test", result.getTestName(), "Test name should match");
        assertEquals(1L, result.getTestId(), "Test ID should be set from saved instance");
        assertEquals(result, Main.currentTest, "Main.currentTest should be updated");
        assertEquals(-1, Main.seed, "Seed should be updated based on testRequest");

        verify(databaseRepository).findById(1L);
        // Expect one call to testRepository.save in this positive path.
        verify(testRepository, times(1)).save(any(server.model.Test.class));
    }

    @Test
    public void testCreateNewTestSession_CurrentTestExists() {
        // Set an existing current test with endDateTime == null to indicate it is still running.
        server.model.Test existingTest = TestBuilder.VALID_TEST_NOENDDATETIME;
        Main.currentTest = existingTest;

        // Set up stubbing for finding the current test so that it will be found during stopTest().
        when(testRepository.findById(existingTest.getTestId())).thenReturn(Optional.of(existingTest));

        // Prepare TestRequest for a new test session.
        Database newDb = DatabaseBuilder.DEFAULT_DATABASE;
        TestRequest newTestRequest = TestRequestBuilder.DEFAULT_TEST_REQUEST;

        // Simulate resolving the new database using findById
        when(databaseRepository.findById(newTestRequest.databaseId)).thenReturn(Optional.of(newDb));

        // Simulate saving: We expect two save calls:
        // one for stopping the existing test and one for creating the new session.
        server.model.Test newTest = TestBuilder.DEFAULT_TEST;
        when(testRepository.save(any(server.model.Test.class))).thenReturn(newTest);

        server.model.Test result = testService.createNewTestSession(newTestRequest);

        // Verify result
        assertNotNull(result, "Result should not be null");
        assertEquals("default test", result.getTestName(), "Test name should be updated");
        assertEquals(1L, result.getTestId(), "New test ID should be assigned");
        assertEquals(result, Main.currentTest, "Main.currentTest should be updated to new test");
        assertEquals(-1, Main.seed, "Seed should be updated based on testRequest");

        // Verify that stopTest was triggered and that two save calls occurred:
        // one during stopTest (for updating existing test) and one for the new session.
        verify(testRepository, times(2)).save(any(server.model.Test.class));
    }

    @Test
    public void testResolveDatabase_Success() {
        Database databaseToResolve = DatabaseBuilder.DEFAULT_DATABASE;
        when(databaseRepository.findById(databaseToResolve.getDatabaseId())).thenReturn(Optional.of(databaseToResolve));

        Database result = testService.resolveDatabase(databaseToResolve.getDatabaseId());

        assertNotNull(result, "Result should not be null");
        assertEquals(databaseToResolve, result);

        verify(databaseRepository, times(1)).findById(databaseToResolve.getDatabaseId());
    }

    @Test
    public void testResolveDatabase_InvalidDbId() {
        Long invalidDbId = 1000L;
        when(databaseRepository.findById(invalidDbId)).thenReturn(Optional.empty());

        IllegalArgumentException exception = assertThrows(IllegalArgumentException.class,
                () -> testService.resolveDatabase(invalidDbId),
                "Database ID not found: 1000");
        assertEquals("Database ID not found: 1000", exception.getMessage());
    }

    /**
     * Tests updateNumActions by verifying that Main.currentTest is updated and saved.
     */
    @Test
    public void testUpdateNumActions() {
        server.model.Test test = TestBuilder.DEFAULT_TEST;
        Main.currentTest = test;

        testService.updateNumActions(10L, 2L);

        assertEquals(10L, Main.currentTest.getNumSuccessfulActions(), "Successful actions should be updated");
        assertEquals(2L, Main.currentTest.getNumUnsuccessfulActions(), "Unsuccessful actions should be updated");

        verify(testRepository).save(Main.currentTest);
    }

    /**
     * Tests getAllTests by verifying that the correct number of TestResponse objects is returned.
     */
    @Test
    public void testGetAllTests() {
        server.model.Test test1 =TestBuilder.DEFAULT_TEST;
        server.model.Test test2 =TestBuilder.VALID_TEST_2;
        server.model.Test test3 =TestBuilder.VALID_TEST_NOENDDATETIME;
        List<server.model.Test> testList = Arrays.asList(test1, test2, test3);

        when(testRepository.findAll()).thenReturn(testList);

        List<TestResponse> responses = testService.getAllTests();
        assertNotNull(responses, "Response list should not be null");
        assertEquals(3, responses.size(), "There should be 3 test responses");
    }

    /**
     * Tests startTest for a valid test ID and no current running test.
     */
    @Test
    public void testStartTest_NoRunningTest_Success() {
        Main.currentTest = null;

        server.model.Test test = TestBuilder.VALID_TEST_NOENDDATETIME;

        when(testRepository.findById(3L)).thenReturn(Optional.of(test));
        when(testRepository.save(any(server.model.Test.class))).thenReturn(test);

        server.model.Test result = testService.startTest(3L);

        assertNotNull(result, "Result should not be null");
        assertEquals("test with no end datetime", result.getTestName(), "Test name should match");
        assertNotNull(result.getStartDateTime(), "Start date/time should be set");
        assertNull(result.getEndDateTime(), "End date/time should be null for a running test");

        verify(testRepository, times(1)).findById(3L);
        verify(testRepository, times(1)).save(any(server.model.Test.class));
    }

    /**
     * Tests startTest for a valid test ID and there is a current running test.
     */
    @Test
    public void testStartTest_RunningTest_Success() {
        TestService testServiceSpy = spy(testService);

        Main.currentTest = TestBuilder.DEFAULT_TEST;
        server.model.Test test = TestBuilder.VALID_TEST_NOENDDATETIME;

        when(testRepository.findById(3L)).thenReturn(Optional.of(test));
        when(testRepository.save(any(server.model.Test.class))).thenReturn(test);

        doNothing().when(testServiceSpy).stopTest(anyLong(), eq(TestStatus.COMPLETED));

        server.model.Test result = testServiceSpy.startTest(3L);

        assertNotNull(result, "Result should not be null");
        assertEquals("test with no end datetime", result.getTestName(), "Test name should match");
        assertNotNull(result.getStartDateTime(), "Start date/time should be set");
        assertNull(result.getEndDateTime(), "End date/time should be null for a running test");

        verify(testRepository, times(1)).findById(3L);
        verify(testRepository, times(1)).save(any(server.model.Test.class));
        verify(testServiceSpy, times(1))
                .stopTest(eq(TestBuilder.DEFAULT_TEST.getTestId()), eq(TestStatus.COMPLETED));
    }

    /**
     * Tests startTest with an invalid test ID by expecting an IllegalArgumentException.
     */
    @Test
    public void testStartTest_InvalidId() {
        when(testRepository.findById(999L)).thenReturn(Optional.empty());
        Exception exception = assertThrows(IllegalArgumentException.class,
                () -> testService.startTest(999L),
                "Expected startTest() to throw exception for invalid ID");
        assertEquals("Test ID not found: 999", exception.getMessage());
    }

    /**
     * Tests stopTest when the test is running (endDateTime is null).
     */
    @Test
    public void testStopTest_WhenTestIsRunning() {
        server.model.Test runningTest = TestBuilder.VALID_TEST_NOENDDATETIME;
        when(testRepository.findById(3L)).thenReturn(Optional.of(runningTest));

        testService.stopTest(3L, TestStatus.COMPLETED);

        assertNotNull(runningTest.getEndDateTime(), "End date/time should be set after stopping the test");
        assertEquals(TestStatus.COMPLETED, runningTest.getStatus(), "Test status should match");
        verify(testRepository).save(runningTest);
    }

    /**
     * Tests stopTest when the test is already stopped (endDateTime is not null).
     * No update should occur.
     */
    @Test
    public void testStopTest_WhenTestAlreadyStopped() {
        server.model.Test stoppedTest = TestBuilder.DEFAULT_TEST;
        when(testRepository.findById(1L)).thenReturn(Optional.of(stoppedTest));

        testService.stopTest(1L, TestStatus.COMPLETED);

        assertNotNull(stoppedTest.getEndDateTime());
        assertEquals(TestStatus.COMPLETED, stoppedTest.getStatus(), "Test status should match");
        verify(testRepository, times(0)).save(stoppedTest);
    }

    /**
     * Tests stopTest with an invalid testId.
     */
    @Test
    public void testStopTest_InvalidTestId() {
        Long nonExistentTestId = 999L;
        when(testRepository.findById(nonExistentTestId)).thenReturn(Optional.empty());

        testService.stopTest(nonExistentTestId, TestStatus.COMPLETED);

        verify(testRepository, times(1)).findById(nonExistentTestId);
        verify(testRepository, never()).save(any(server.model.Test.class));
    }

    /**
     * Tests deleteTest by verifying that a running test is stopped and then deleted.
     */
    @Test
    public void testDeleteTest_Success() {
        assert Main.currentTest == null;

        server.model.Test testToDelete = TestBuilder.VALID_TEST_2;
        assert testToDelete.getEndDateTime() != null;

        when(testRepository.findById(2L)).thenReturn(Optional.of(testToDelete));

        testService.deleteTest(2L);

        verify(testRepository).delete(testToDelete);
    }

    /**
     * Tests deleteTest with an invalid test ID by expecting an IllegalArgumentException.
     */
    @Test
    public void testDeleteTest_InvalidId() {
        when(testRepository.findById(999L)).thenReturn(Optional.empty());
        Exception exception = assertThrows(IllegalArgumentException.class,
                () -> testService.deleteTest(999L),
                "Expected deleteTest() to throw exception for non-existent test");
        assertEquals("Test not found: 999", exception.getMessage());
    }

    /**
     * Tests deleteTest with a test with null end date time.
     */
    @Test
    public void testDeleteTest_NullEndDateTime() {
        assert Main.currentTest == null;
        TestService testServiceSpy = spy(testService);

        server.model.Test testToDelete = TestBuilder.VALID_TEST_NOENDDATETIME;
        assert testToDelete.getEndDateTime() == null;

        when(testRepository.findById(3L)).thenReturn(Optional.of(testToDelete));

        doNothing().when(testServiceSpy).stopTest(anyLong(), eq(TestStatus.COMPLETED));

        testServiceSpy.deleteTest(3L);

        verify(testServiceSpy, times(1)).stopTest(eq(3L), eq(TestStatus.COMPLETED));
        verify(testRepository, times(1)).delete(testToDelete);
    }

    /**
     * Tests deleteTest with an existing running test.
     */
    @Test
    public void testDeleteTest_ExistingRunningTest() {
        TestService testServiceSpy = spy(testService);
        Main.currentTest = TestBuilder.RUNNING_TEST;
        assert Main.currentTest != null;

        server.model.Test testToDelete = TestBuilder.RUNNING_TEST;
        assert testToDelete.getEndDateTime() == null;

        when(testRepository.findById(5L)).thenReturn(Optional.of(testToDelete));

        doNothing().when(testServiceSpy).stopTest(anyLong(), eq(TestStatus.COMPLETED));

        testServiceSpy.deleteTest(5L);

        verify(testServiceSpy, times(1)).stopTest(eq(5L), eq(TestStatus.COMPLETED));
        verify(testRepository, times(1)).delete(testToDelete);
    }

    @Test
    public void testDeleteTest_ExistingRunningTestAndHaveEndDateTime() {
        TestService testServiceSpy = spy(testService);
        Main.currentTest = TestBuilder.RUNNING_TEST;
        assert Main.currentTest != null;

        server.model.Test testToDelete = TestBuilder.VALID_TEST_2;
        assert testToDelete.getEndDateTime() != null;

        when(testRepository.findById(2L)).thenReturn(Optional.of(testToDelete));

        doNothing().when(testServiceSpy).stopTest(anyLong(), eq(TestStatus.COMPLETED));

        testServiceSpy.deleteTest(2L);

        verify(testServiceSpy, times(1)).stopTest(eq(2L), eq(TestStatus.COMPLETED));
        verify(testRepository, times(1)).delete(testToDelete);
    }

}

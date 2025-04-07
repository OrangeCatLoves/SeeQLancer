package server;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.junit.jupiter.api.Assertions.fail;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import java.util.Optional;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import server.model.Database;
import server.model.TestRequest;
import server.repository.DatabaseRepository;
import server.repository.TestRepository;
import server.services.TestService;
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
        Main.seed = 0;
        Main.sqlancer = new DummySqlancer();
    }

//    @Test
//    public void testCreateNewTestSession_CurrentTestExists() {
//        Main.currentTest = TestBuilder.DEFAULT_TEST;
//        when(testRepository.findById(1L)).thenReturn(Optional.of(TestBuilder.DEFAULT_TEST));
//        when(testRepository.save(TestBuilder.DEFAULT_TEST)).thenReturn(TestBuilder.DEFAULT_TEST);
//
//        TestRequest testRequest = TestRequestBuilder.VALID_TEST_REQUEST_2;
//
//        Database db = new Database();
//        db.setDatabaseId(30L);
//        when(databaseRepository.findById(30L)).thenReturn(Optional.of(db));
//
//        server.model.Test newTest = TestBuilder.VALID_TEST_2;
//
//        when(testRepository.save(any(server.model.Test.class))).thenReturn(newTest);
//
//        server.model.Test result = testService.createNewTestSession(testRequest);
//
//        assertNotNull(result);
//        assertEquals("test 2", result.getTestName());
//        assertEquals(30L, result.getTestId());
//        assertEquals(result, Main.currentTest);
//        assertEquals(20, Main.seed);
//
//        // Verify that stopTest was triggered by checking the repository lookup.
//        verify(testRepository).findById(1L);
//        // Expect two saves: one in stopTest and one for the new session.
//        verify(testRepository, times(2)).save(any(server.model.Test.class));
//    }
}

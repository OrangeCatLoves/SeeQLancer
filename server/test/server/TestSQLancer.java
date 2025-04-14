package server;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.junit.jupiter.MockitoExtension;
import server.services.TestService;

import java.nio.file.Path;
import java.nio.file.Paths;

import static org.junit.jupiter.api.Assertions.*;

@ExtendWith(MockitoExtension.class)
public class TestSQLancer {

    private SQLancer sqlancer;
    private static final String JAR_PATH = "fake-sqlancer.jar";
    private static final String[] ARGS = {"--arg1", "--arg2"};

    /**
     * Sets up the test environment before each test.
     */
    @BeforeEach
    void setUp() {
        sqlancer = new SQLancer(JAR_PATH, null); 
    }

    /**
     * Tears down the test environment after each test.
     */
    @Test
    void testIsRunningWhenNotStarted() {
        assertFalse(sqlancer.isRunning(), "SQLancer should not be running initially");
    }

    /**
     * Tests the process creation with the correct arguments.
     */
    @Test
    void testCreateSQLancerProcess() {
        ProcessBuilder pb = sqlancer.createSQLancerProcess(ARGS);

        String[] command = pb.command().toArray(new String[0]);
        assertEquals("java", command[0], "Command should start with 'java'");
        assertEquals("-jar", command[1], "Command should include '-jar'");
        assertEquals(JAR_PATH, command[2], "Command should include the JAR path");
        assertEquals("--arg1", command[3], "First arg should be included");
        assertEquals("--arg2", command[4], "Second arg should be included");

        Path expectedDir = Paths.get(JAR_PATH).toAbsolutePath().getParent();
        assertEquals(expectedDir.toFile(), pb.directory(), "Working directory should be JAR's parent");
    }
}
package server;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.junit.jupiter.api.Assertions.fail;
import org.junit.jupiter.api.BeforeEach;

import org.junit.jupiter.api.Test;
import server.services.TestService;

public class TestSQLancer {
    private static final String JAR_PATH = "../target/sqlancer-*.jar";
    private static TestService testServiceInstance;

    @BeforeEach
    public void setUp() {
        testServiceInstance = new TestService();
    }

    @Test
    public void testStartWithInvalidPath() {
        String invalidJarPath = "notsqlancer.jar";
        SQLancer sqlancer = new SQLancer(invalidJarPath, testServiceInstance);
        sqlancer.start(new String[] { "--num-threads", "4", "sqlite3", "--oracle", "NoREC" });
        assertFalse(sqlancer.isRunning());
    }
}

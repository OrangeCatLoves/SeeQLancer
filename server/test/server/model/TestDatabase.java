import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;
import java.util.Arrays;
import java.util.List;
import org.junit.jupiter.api.Test;
import org.mockito.*;
import org.mockito.junit.jupiter.MockitoSettings;
import org.mockito.quality.Strictness;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.context.junit.jupiter.SpringJUnitConfig;
import server.model.Database;
import server.model.DBMS;
import server.repository.DatabaseRepository;
import server.services.DatabaseService;

public class TestDatabase {

    @Mock
    private Database database;

    @Mock
    private DatabaseRepository databaseRepository;  // Mock the repository

    @Mock
    private Database databaseToRun;  // Mock the Database object

    @Mock
    private Connection mockConnection;  // Mock the Connection object

    @InjectMocks
    private DatabaseService databaseService;  // Service to test

    /**
     * Tests the toString() method.
     */
    @Test
    public void testToString() {
        // Setup a Database object
        Database db = new Database("Test DB", "postgres", "localhost", "5432", "user", "password");

        // Expected string representation
        String expectedString = "Database [databaseId=null, databaseName=Test DB, dbms=postgres, hostname=localhost, port=5432, username=user, password=password]";

        // Assert that toString() produces the expected output
        assertEquals(expectedString, db.toString());
    }

    /**
     * Tests the buildJdbcUrl() method for SQLite.
     */
    @Test
    public void testBuildJdbcUrl_SQLite() {
        // Setup Database object for SQLite
        Database db = new Database("Test DB", "sqlite3", "localhost", "5432", "user", "password");

        // Expected JDBC URL for SQLite
        String expectedUrl = "jdbc:sqlite:localhost";

        // Assert that buildJdbcUrl generates the expected URL
        assertEquals(expectedUrl, db.buildJdbcUrl());
    }

    /**
     * Tests the buildJdbcUrl() method for DuckDB.
     */
    @Test
    public void testBuildJdbcUrl_DuckDB() {
        // Setup Database object for DuckDB
        Database db = new Database("Test DB", "duckdb", "localhost", "5432", "user", "password");

        // Expected JDBC URL for DuckDB
        String expectedUrl = "jdbc:duckdb:localhost";

        // Assert that buildJdbcUrl generates the expected URL
        assertEquals(expectedUrl, db.buildJdbcUrl());
    }

    /**
     * Tests the buildJdbcUrl() method for unsupported DBMS type.
     */
    @Test
    public void testBuildJdbcUrl_UnsupportedDBMS() {
        // Setup Database object for unsupported DBMS
        Database db = new Database("Test DB", "mysql", "localhost", "5432", "user", "password");

        // Assert that buildJdbcUrl throws an UnsupportedOperationException for unsupported DBMS
        assertThrows(UnsupportedOperationException.class, db::buildJdbcUrl);
    }
}


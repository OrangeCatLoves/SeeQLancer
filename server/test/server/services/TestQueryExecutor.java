package server.services;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.spy;
import static org.mockito.Mockito.when;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.ResultSet;
import java.sql.ResultSetMetaData;
import java.sql.SQLException;
import java.sql.Statement;
import java.util.List;
import java.util.Properties;

import org.junit.jupiter.api.Test;
import org.mockito.MockedStatic;
import org.mockito.Mockito;
import server.model.Database;
import testutil.DatabaseBuilder;

public class TestQueryExecutor {

    /**
     * database.buildJdbcUrl() throws an exception.
     */
    @Test
    public void testExecuteQueries_BuildJdbcUrlThrows() {
        // Create a mock Database that throws an exception when building the JDBC URL.
        Database db = mock(Database.class);
        when(db.buildJdbcUrl()).thenThrow(new RuntimeException("build error"));

        QueryExecutor executor = new QueryExecutor(db);
        List<String> outputs = executor.executeQueries("any query");

        assertEquals(1, outputs.size());
        assertTrue(outputs.get(0).contains("[ERROR] Failed to build JDBC URL: build error"));
    }

    /**
     * Query string is empty or only contains delimiters/whitespace.
     * Expect that no queries are executed and the output list remains empty.
     */
    @Test
    public void testExecuteQueries_EmptyQueries() throws Exception {
        Database db = spy(DatabaseBuilder.DEFAULT_DATABASE);
        when(db.buildJdbcUrl()).thenReturn("jdbc:test");

        Properties expectedProps = new Properties();
        expectedProps.setProperty("user", db.getUsername());
        expectedProps.setProperty("password", db.getPassword());

        // Set up mocks for Connection and Statement.
        Connection conn = mock(Connection.class);
        Statement stmt = mock(Statement.class);
        when(conn.createStatement()).thenReturn(stmt);

        try (MockedStatic<DriverManager> dm = Mockito.mockStatic(DriverManager.class)) {
            dm.when(() -> DriverManager.getConnection("jdbc:test", expectedProps)).thenReturn(conn);

            QueryExecutor executor = new QueryExecutor(db);
            // Query string with only empty queries.
            List<String> outputs = executor.executeQueries("   ;   ; ");

            // No non-empty query is executed, so outputs should be empty.
            assertTrue(outputs.isEmpty());
        }
    }

    /**
     * Query that returns false (i.e. does not yield a ResultSet).
     * Expect that nothing is added to outputs.
     */
    @Test
    public void testExecuteQueries_QueryNoResultSet() throws Exception {
        Database db = spy(DatabaseBuilder.DEFAULT_DATABASE);
        when(db.buildJdbcUrl()).thenReturn("jdbc:test");
        Properties expectedProps = new Properties();
        expectedProps.setProperty("user", db.getUsername());
        expectedProps.setProperty("password", db.getPassword());

        Connection conn = mock(Connection.class);
        Statement stmt = mock(Statement.class);
        when(conn.createStatement()).thenReturn(stmt);
        // Simulate that the query execution returns false.
        when(stmt.execute("UPDATE table SET x=1")).thenReturn(false);

        try (MockedStatic<DriverManager> dm = Mockito.mockStatic(DriverManager.class)) {
            dm.when(() -> DriverManager.getConnection("jdbc:test", expectedProps)).thenReturn(conn);

            QueryExecutor executor = new QueryExecutor(db);
            List<String> outputs = executor.executeQueries("UPDATE table SET x=1");

            assertTrue(outputs.isEmpty());
        }
    }

    /**
     * Successful query that returns a ResultSet with one row.
     * Expect the output string to be built including header and the row.
     */
    @Test
    public void testExecuteQueries_QueryWithResultSet() throws Exception {
        Database db = spy(DatabaseBuilder.DEFAULT_DATABASE);
        when(db.buildJdbcUrl()).thenReturn("jdbc:test");
        Properties expectedProps = new Properties();
        expectedProps.setProperty("user", db.getUsername());
        expectedProps.setProperty("password", db.getPassword());

        // Set up Connection and Statement mocks.
        Connection conn = mock(Connection.class);
        Statement stmt = mock(Statement.class);
        when(conn.createStatement()).thenReturn(stmt);
        // For the query, simulate that execute returns true.
        when(stmt.execute("SELECT * FROM test")).thenReturn(true);

        // Create mocks for ResultSet and ResultSetMetaData.
        ResultSet rs = mock(ResultSet.class);
        ResultSetMetaData meta = mock(ResultSetMetaData.class);
        when(stmt.getResultSet()).thenReturn(rs);
        when(rs.getMetaData()).thenReturn(meta);

        // Suppose we have 2 columns: header "col1" and "col2"
        when(meta.getColumnCount()).thenReturn(2);
        when(meta.getColumnName(1)).thenReturn("col1");
        when(meta.getColumnName(2)).thenReturn("col2");
        // Simulate one row: first call to rs.next() returns true, then false.
        when(rs.next()).thenReturn(true).thenReturn(false);
        when(rs.getString(1)).thenReturn("value1");
        when(rs.getString(2)).thenReturn("value2");

        try (MockedStatic<DriverManager> dm = Mockito.mockStatic(DriverManager.class)) {
            dm.when(() -> DriverManager.getConnection("jdbc:test", expectedProps)).thenReturn(conn);

            QueryExecutor executor = new QueryExecutor(db);
            List<String> outputs = executor.executeQueries("SELECT * FROM test");

            // Expected result builds a header row then one row of values.
            // The built string (after trim) should be: "col1\tcol2\nvalue1\tvalue2"
            String expectedOutput = "col1\tcol2\nvalue1\tvalue2";
            assertEquals(1, outputs.size());
            assertEquals(expectedOutput, outputs.get(0));
        }
    }

    /**
     * Multiple queries in one call.
     * The first query returns false (non-result), and the second returns a ResultSet.
     * Expect that only the second query’s output is added.
     */
    @Test
    public void testExecuteQueries_MultipleQueries() throws Exception {
        Database db = spy(DatabaseBuilder.DEFAULT_DATABASE);
        when(db.buildJdbcUrl()).thenReturn("jdbc:test");
        Properties expectedProps = new Properties();
        expectedProps.setProperty("user", db.getUsername());
        expectedProps.setProperty("password", db.getPassword());

        Connection conn = mock(Connection.class);
        Statement stmt = mock(Statement.class);
        when(conn.createStatement()).thenReturn(stmt);

        // Setup behavior for each query:
        // First query: "UPDATE table SET x=1" → returns false.
        when(stmt.execute("UPDATE table SET x=1")).thenReturn(false);
        // Second query: "SELECT * FROM test" → returns true.
        when(stmt.execute("SELECT * FROM test")).thenReturn(true);

        // For the second query, set up a ResultSet with header and one row.
        ResultSet rs = mock(ResultSet.class);
        ResultSetMetaData meta = mock(ResultSetMetaData.class);
        when(stmt.getResultSet()).thenReturn(rs);
        when(rs.getMetaData()).thenReturn(meta);
        when(meta.getColumnCount()).thenReturn(2);
        when(meta.getColumnName(1)).thenReturn("col1");
        when(meta.getColumnName(2)).thenReturn("col2");
        when(rs.next()).thenReturn(true).thenReturn(false);
        when(rs.getString(1)).thenReturn("value1");
        when(rs.getString(2)).thenReturn("value2");

        try (MockedStatic<DriverManager> dm = Mockito.mockStatic(DriverManager.class)) {
            dm.when(() -> DriverManager.getConnection("jdbc:test", expectedProps)).thenReturn(conn);

            QueryExecutor executor = new QueryExecutor(db);
            // Compose multiple queries: first non-result query, then a result-set query; note the trailing semicolon.
            List<String> outputs = executor.executeQueries("UPDATE table SET x=1; SELECT * FROM test; ");

            // Expect outputs list to have one element corresponding to the SELECT query.
            String expectedOutput = "col1\tcol2\nvalue1\tvalue2";
            assertEquals(1, outputs.size());
            assertEquals(expectedOutput, outputs.get(0));
        }
    }
}

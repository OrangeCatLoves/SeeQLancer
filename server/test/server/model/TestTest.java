package server.model;

import static org.junit.jupiter.api.Assertions.assertTrue;

import org.junit.jupiter.api.Test;

import testutil.TestBuilder;

public class TestTest {

    @Test
    public void testToString_DefaultTest() {
        String result = TestBuilder.DEFAULT_TEST.toString();

        assertTrue(result.contains("testId=1"));
        assertTrue(result.contains("testName=default test"));
        assertTrue(result.contains("oracle=NOREC"));
        assertTrue(result.contains("dbms=Database [databaseId=null, databaseName=Default DuckDB, dbms=duckdb, " +
                "hostname=, port=, username=, password=]"));
        assertTrue(result.contains("status=COMPLETED"));
        assertTrue(result.contains("startDateTime=2024-01-01T00:00"));
        assertTrue(result.contains("endDateTime=2024-01-01T12:00"));
        assertTrue(result.contains("timeout=-1"));
        assertTrue(result.contains("numTries=100"));
        assertTrue(result.contains("randomSeed=-1"));
        assertTrue(result.contains("numThreads=8"));
        assertTrue(result.contains("maxExpressionDepth=3"));
        assertTrue(result.contains("numSuccessfulActions=100000"));
        assertTrue(result.contains("numUnsuccessfulActions=200000"));
    }
}

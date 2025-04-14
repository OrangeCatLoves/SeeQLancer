package server.model;

import static org.junit.jupiter.api.Assertions.assertTrue;

import org.junit.jupiter.api.Test;

import testutil.BugBuilder;

public class TestBug {

    @Test
    public void bugToString_ValidBug3() {
        String result = BugBuilder.VALID_BUG_3.toString();
        System.out.println(result);

        assertTrue(result.contains("bugId=3"));
        assertTrue(result.contains("bugName=test bug 3"));
        assertTrue(result.contains("test=Test [testId=1, testName=default test, oracle=NOREC, " +
                "dbms=Database [databaseId=null, databaseName=Default DuckDB, dbms=duckdb, hostname=, port=, " +
                "username=, password=], status=COMPLETED, startDateTime=2024-01-01T00:00, " +
                "endDateTime=2024-01-01T12:00, timeout=-1, numTries=100, randomSeed=-1, numThreads=8, " +
                "maxExpressionDepth=3, numSuccessfulActions=100000, numUnsuccessfulActions=200000]"));
        assertTrue(result.contains("severity=CRITICAL"));
//        assertTrue(result.contains("bugLabel=server.model.Label@2b6856dd"));
        assertTrue(result.contains("status=RESOLVED"));
        assertTrue(result.contains("stackTrace=stack trace 3"));
        assertTrue(result.contains("time=2023-08-10T11:32:10"));
        assertTrue(result.contains("seedValue=30"));
        assertTrue(result.contains("schema=schema 3"));

    }
}

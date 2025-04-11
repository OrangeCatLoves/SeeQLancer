package server;

import java.util.ArrayList;
import java.util.List;

import server.model.DBMS;
import server.model.Test;

public final class CommandBuilder {

    // Private constructor to prevent instantiation
    private CommandBuilder() {
        throw new UnsupportedOperationException("Utility class");
    }

    /**
     * Builds a command string using the provided TestRequest object.
     *
     * Example output: java -jar sqlancer-2.0.0.jar --num-threads 4 sqlite3 --oracle
     * NoREC
     *
     * @param request
     *                The TestRequest object containing the test parameters.
     *
     * @return The command string.
     */
    public static String[] buildCommand(Test test) {
        List<String> command = new ArrayList<>();

        command.add("--max-expression-depth");
        command.add(String.valueOf(test.getMaxExpressionDepth()));

        command.add("--num-threads");
        command.add(String.valueOf(test.getNumThreads()));

        command.add("--num-tries");
        command.add(String.valueOf(test.getNumTries()));

        command.add("--random-seed");
        command.add(String.valueOf(test.getRandomSeed()));

        command.add("--timeout-seconds");
        command.add(String.valueOf(test.getTimeout()));

        // command.add("--use-reducer");

        // add hostname and port if specified (for custom DBs)
        if (test.getDatabaseToTest().getHostname() != null && !test.getDatabaseToTest().getHostname().isBlank()) {
            command.add("--host");
            command.add(test.getDatabaseToTest().getHostname());
        }

        if (test.getDatabaseToTest().getPort() != null && !test.getDatabaseToTest().getPort().isBlank()) {
            command.add("--port");
            command.add(test.getDatabaseToTest().getPort());
        }

        if (test.getDatabaseToTest().getUsername() != null && !test.getDatabaseToTest().getUsername().isBlank()
                && test.getDatabaseToTest().getPassword() != null
                && !test.getDatabaseToTest().getPassword().isBlank()) {
            command.add("--username");
            command.add(test.getDatabaseToTest().getUsername());
            command.add("--password");
            command.add(test.getDatabaseToTest().getPassword());
        }

        // add DBMS (eg. "duckdb")
        command.add(test.getDatabaseToTest().getDbms());

        // add oracle (eg. "NOREC")
        if (test.getDatabaseToTest().getDbms() != "h2") {
            // h2 does not require an oracle to be specified
            command.add("--oracle");
            command.add(test.getOracle());
        }

        return command.toArray(new String[0]);
    }
}

package server;

import java.util.ArrayList;
import java.util.List;

import server.model.TestRequest;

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
    public static String[] buildCommand(TestRequest request) {
        List<String> command = new ArrayList<>();

        command.add("--num-threads");
        command.add(String.valueOf(request.numThreads));

        command.add("--num-tries");
        command.add(String.valueOf(request.numTries));

        command.add("--random-seed");
        command.add(String.valueOf(request.randomSeed));

        command.add("--timeout-seconds");
        command.add(String.valueOf(request.timeout));

        command.add("--use-reducer");

        // add hostname and port if specified (for custom DBs)
        if (request.database.getHostname() != null && !request.database.getHostname().isBlank()) {
            command.add("--host");
            command.add(request.database.hostname);
        }

        if (request.database.getPort() != null && !request.database.getPort().isBlank()) {
            command.add("--port");
            command.add(request.database.getPort());
        }

        // add DBMS (eg. "duckdb")
        command.add(request.database.getDbmsName());

        // add oracle (eg. "NOREC")
        command.add("--oracle");
        command.add(request.oracle);

        return command.toArray(new String[0]);
    }
}

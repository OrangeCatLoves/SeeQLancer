package sqlancer.common.services;

import sqlancer.common.model.TestRequest;

public final class CommandBuilder {

    // Private constructor to prevent instantiation
    private CommandBuilder() {
        throw new UnsupportedOperationException("Utility class");
    }

    /**
     * Builds a command string using the provided TestRequest object.
     *
     * Example output: java -jar sqlancer-2.0.0.jar --num-threads 4 sqlite3 --oracle NoREC
     *
     * @param request
     *            The TestRequest object containing the test parameters.
     *
     * @return The command string.
     */
    public static String[] buildCommand(TestRequest request) {
        return new String[] {
            "--num-threads" + String.valueOf(request.numThreads),
            "--random-seed" + String.valueOf(request.randomSeed),
            "--num-tries" + String.valueOf(request.numTries),
            "--timeout-seconds" + String.valueOf(request.timeout),
            request.dbms,
            "--oracle" + request.oracle
        };
    }
}

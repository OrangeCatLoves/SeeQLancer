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
    public static String buildCommand(TestRequest request) {
        StringBuilder sb = new StringBuilder();
        sb.append("java -jar sqlancer-2.0.0.jar");
        sb.append(" --num-threads ").append(request.numThreads);
        sb.append(" ").append(request.dbms);
        sb.append(" --oracle ").append(request.oracle);
        // You could add additional parameters if needed, for example timeout, numTries, randomSeed, etc.
        return sb.toString();
    }
}

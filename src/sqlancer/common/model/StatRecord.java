package sqlancer.common.model;


import java.text.DateFormat;
import java.text.SimpleDateFormat;
import java.util.Date;

public class StatRecord {
    private String timestamp;
    private long totalQueries;
    private int queriesPerSecond;
    private double databasesPerSecond;
    private int successRate;
    private int threadsShutdown;

    public StatRecord(Date date, long totalQueries, int queriesPerSecond, double databasesPerSecond, int successRate,
            int threadsShutdown) {
        DateFormat dateFormat = new SimpleDateFormat("yyyy/MM/dd HH:mm:ss");
        this.timestamp = dateFormat.format(date);
        this.totalQueries = totalQueries;
        this.queriesPerSecond = queriesPerSecond;
        this.databasesPerSecond = databasesPerSecond;
        this.successRate = successRate;
        this.threadsShutdown = threadsShutdown;
    }

    @Override
    public String toString() {
        return String.format(
                "[%s] Executed %d queries (%d queries/s; %.2f/s dbs, successful statements: %2d%%). Threads shut down: %d.",
                timestamp, totalQueries, queriesPerSecond, databasesPerSecond, successRate, threadsShutdown);
    }

    public String getTimestamp() {
        return timestamp;
    }

    public long getTotalQueries() {
        return totalQueries;
    }

    public int getQueriesPerSecond() {
        return queriesPerSecond;
    }

    public double getDatabasesPerSecond() {
        return databasesPerSecond;
    }

    public int getSuccessRate() {
        return successRate;
    }

    public int getThreadsShutdown() {
        return threadsShutdown;
    }
}

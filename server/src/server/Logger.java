package server;

import java.io.File;
import java.io.FileWriter;
import java.io.IOException;
import java.io.PrintWriter;
import java.text.SimpleDateFormat;
import java.util.Date;

/**
 * Logger for writing timestamped logs to a file.
 */
public class Logger {

    private static Logger instance;
    private PrintWriter writer;

    /**
     * Private constructor to initialize the logger and create a log file.
     *
     * @throws RuntimeException If the logger fails to initialize.
     */
    private Logger() {
        try {
            String date = new SimpleDateFormat("yyyy-MM-dd_HH:mm:ss").format(new Date());
            File logsDir = new File("logs");
            if (!logsDir.exists()) {
                logsDir.mkdirs();
                System.out.println("[DEBUG] Created logs directory: " + logsDir.getAbsolutePath());
            }
            File logFile = new File(logsDir, date + ".log");
            writer = new PrintWriter(new FileWriter(logFile, true), true);
            System.out.println("[DEBUG] Logger initialized, writing to: " + logFile.getAbsolutePath());
        } catch (IOException e) {
            System.err.println("[ERROR] Failed to initialize Logger: " + e.getMessage());
            e.printStackTrace();
            throw new RuntimeException("Logger initialization failed", e);
        }
    }

    /**
     * Returns the singleton instance of the Logger, creating it if necessary.
     *
     * @return Singleton Logger instance.
     */
    public static synchronized Logger getInstance() {
        if (instance == null) {
            instance = new Logger();
        }
        return instance;
    }

    /**
     * Sets the Logger singleton instance manually.
     *
     * @param logger Logger instance to set.
     */
    public static synchronized void setInstance(Logger logger) {
        if (instance == null) {
            instance = logger;
        } else {
            System.err.println("[ERROR] Logger instance already set, cannot override");
        }
    }

    /**
     * Logs a message to the log file with a timestamp.
     *
     * @param message Message to log.
     */
    public void log(String message) {
        if (writer != null) {
            writer.println(new SimpleDateFormat("yyyy-MM-dd HH:mm:ss").format(new Date()) + " - " + message);
        } else {
            System.err.println("[ERROR] Logger not initialized, cannot log: " + message);
        }
    }

    /**
     * Closes the logger and releases file resources.
     */
    public void close() {
        if (writer != null) {
            writer.close();
            System.out.println("[DEBUG] Logger closed");
        }
    }
}

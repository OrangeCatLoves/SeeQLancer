package server;

import java.io.*;
import java.nio.file.Path;
import java.nio.file.Paths;

import server.model.TestStatus;
import server.services.TestService;

/**
 * Wrapper for managing the SQLancer testing process.
 */
public class SQLancer {

    private static TestService testService;
    private static String sqlancerJar;
    private Process sqlancerProcess;
    private Logger logger = Logger.getInstance();
    private Thread outputLoggerThread;
    private Thread errorLoggerThread;
    private Thread watcherThread;

    /**
     * Constructs a SQLancer wrapper with the specified JAR path and TestService.
     *
     * @param jarPath Path to the SQLancer JAR file.
     * @param testServiceInstance TestService instance for updating test status.
     */
    public SQLancer(String jarPath, TestService testServiceInstance) {
        sqlancerJar = jarPath;
        testService = testServiceInstance;
    }

    /**
     * Returns whether the SQLancer process is currently running.
     *
     * @return True if running, false otherwise.
     */
    public boolean isRunning() {
        return sqlancerProcess != null && sqlancerProcess.isAlive();
    }

    /**
     * Starts the SQLancer process with the specified arguments.
     *
     * @param args Arguments to pass to the SQLancer process.
     */
    public void start(String[] args) {
        if (isRunning()) {
            System.out.println("[DEBUG] SQLancer already running");
            return;
        }
        System.out.println("[DEBUG] Starting SQLancer with args: " + String.join(" ", args));
        ProcessBuilder pb = createSQLancerProcess(args);
        try {
            sqlancerProcess = pb.start();
            System.out.println("[DEBUG] SQLancer process started with PID: " + sqlancerProcess.pid());

            startLoggingStreams();
            startWatcherThread();
        } catch (IOException e) {
            System.err.println("[ERROR] Failed to start SQLancer: " + e.getMessage());
            e.printStackTrace();
        }
    }

    /**
     * Stops the SQLancer process.
     */
    public void stop() {
        if (isRunning()) {
            System.out.println("[DEBUG] Stopping SQLancer process...");
            sqlancerProcess.destroy();
            try {
                sqlancerProcess.waitFor();
                System.out.println("[DEBUG] SQLancer process terminated");
            } catch (InterruptedException e) {
                System.err.println("[ERROR] Interrupted while waiting for SQLancer termination: " + e.getMessage());
                sqlancerProcess.destroyForcibly();
            }
        }
        if (outputLoggerThread != null) {
            outputLoggerThread.interrupt();
        }
        if (errorLoggerThread != null) {
            errorLoggerThread.interrupt();
        }
    }

    /**
     * Creates a ProcessBuilder for starting the SQLancer process with the specified arguments.
     *
     * @param args Arguments to pass to the process.
     * @return Configured ProcessBuilder.
     */
    public ProcessBuilder createSQLancerProcess(String[] args) {
        String[] command = new String[args.length + 3];
        command[0] = "java";
        command[1] = "-jar";
        command[2] = sqlancerJar;
        System.arraycopy(args, 0, command, 3, args.length);

        ProcessBuilder pb = new ProcessBuilder(command);
        Path jarPath = Paths.get(sqlancerJar).toAbsolutePath().getParent();
        pb.directory(jarPath.toFile());
        return pb;
    }

    /**
     * Creates a BufferedReader for reading input from a given InputStream.
     *
     * @param is InputStream to read from.
     * @return BufferedReader for the InputStream.
     */
    BufferedReader createBufferedReader(InputStream is) {
        return new BufferedReader(new InputStreamReader(is));
    }

    /**
     * Starts threads for logging SQLancer process output and error streams.
     */
    private void startLoggingStreams() {
        outputLoggerThread = new Thread(() -> {
            try (BufferedReader reader = new BufferedReader(new InputStreamReader(sqlancerProcess.getInputStream()))) {
                String line;
                while ((line = reader.readLine()) != null) {
                    logger.log("[SQLancer stdout] " + line);
                }
            } catch (IOException e) {
                if (!Thread.currentThread().isInterrupted()) {
                    logger.log("[ERROR] Failed to read SQLancer stdout: " + e.getMessage());
                }
            }
        });
        outputLoggerThread.setDaemon(true);
        outputLoggerThread.start();

        errorLoggerThread = new Thread(() -> {
            try (BufferedReader reader = new BufferedReader(new InputStreamReader(sqlancerProcess.getErrorStream()))) {
                String line;
                while ((line = reader.readLine()) != null) {
                    logger.log("[SQLancer stderr] " + line);
                }
            } catch (IOException e) {
                if (!Thread.currentThread().isInterrupted()) {
                    logger.log("[ERROR] Failed to read SQLancer stderr: " + e.getMessage());
                }
            }
        });
        errorLoggerThread.setDaemon(true);
        errorLoggerThread.start();
    }

    /**
     * Starts a watcher thread to monitor the SQLancer process and handle exit codes appropriately.
     */
    private void startWatcherThread() {
        watcherThread = new Thread(() -> {
            try {
                int exitCode = sqlancerProcess.waitFor();
                System.out.println("[DEBUG] SQLancer process exited with code: " + exitCode);
                if (exitCode == 0) {
                    logger.log("[ERROR] SQLancer process timed out with code 0");
                    testService.stopTest(Main.currentTest.getTestId(), TestStatus.COMPLETED);
                } else if (exitCode != 143 && exitCode != 255) {
                    logger.log("[ERROR] SQLancer crashed with exit code " + exitCode);
                    testService.stopTest(Main.currentTest.getTestId(), TestStatus.FAILED);
                } else if (exitCode == 255) {
                    logger.log("[INFO] SQLancer finished normally with code 255");
                    testService.stopTest(Main.currentTest.getTestId(), TestStatus.COMPLETED);
                }
            } catch (InterruptedException e) {
                logger.log("[INFO] Watcher thread interrupted, terminating normally.");
            }
        });
        watcherThread.setDaemon(true);
        watcherThread.start();
    }
}

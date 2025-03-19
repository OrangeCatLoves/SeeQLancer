package server;

import java.io.*;
import java.nio.file.Path;
import java.nio.file.Paths;
import server.Logger;

public class SQLancer {
    private static String sqlancerJar;
    private Process sqlancerProcess;
    private Logger logger = Logger.getInstance();
    private Thread outputLoggerThread;
    private Thread errorLoggerThread;

    public SQLancer(String jarPath) {
        sqlancerJar = jarPath;
    }

    public void start(String[] args) {
        if (sqlancerProcess != null && sqlancerProcess.isAlive()) {
            System.out.println("[DEBUG] SQLancer already running");
            return;
        }
        System.out.println("[DEBUG] Starting SQLancer with args: " + String.join(" ", args));
        ProcessBuilder pb = createSQLancerProcess(args);
        try {
            sqlancerProcess = pb.start();
            System.out.println("[DEBUG] SQLancer process started with PID: " + sqlancerProcess.pid());

            startLoggingStreams();
        } catch (IOException e) {
            System.err.println("[ERROR] Failed to start SQLancer: " + e.getMessage());
            e.printStackTrace();
        }
    }

    public void stop() {
        if (sqlancerProcess != null && sqlancerProcess.isAlive()) {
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
        if (outputLoggerThread != null) outputLoggerThread.interrupt();
        if (errorLoggerThread != null) errorLoggerThread.interrupt();
    }

    private ProcessBuilder createSQLancerProcess(String[] args) {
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
}
package server;

import java.io.IOException;
import java.nio.file.Path;
import java.nio.file.Paths;

public class SQLancer {
    private static String sqlancerJar;
    private Process sqlancerProcess;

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
    }

    private ProcessBuilder createSQLancerProcess(String[] args) {
        String[] command = new String[args.length + 3];
        command[0] = "java";
        command[1] = "-jar";
        command[2] = sqlancerJar;
        System.arraycopy(args, 0, command, 3, args.length);

        ProcessBuilder pb = new ProcessBuilder(command);
        pb.redirectOutput(ProcessBuilder.Redirect.INHERIT);
        pb.redirectError(ProcessBuilder.Redirect.INHERIT);

        Path jarPath = Paths.get(sqlancerJar).toAbsolutePath().getParent();
        pb.directory(jarPath.toFile());
        return pb;
    }
}
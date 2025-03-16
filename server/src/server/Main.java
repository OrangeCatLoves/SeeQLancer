package server;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

import java.io.IOException;
import java.nio.file.*;

@SpringBootApplication
public class Main implements CommandLineRunner {
    private static String sqlancerJar = "../target/sqlancer-2.0.0.jar";
    private static Process sqlancerProcess;

    @Value("${server.port:8081}")  
    private int port;

    public static void main(String[] args) {
        if (args.length > 0) {
            sqlancerJar = args[0];
        }
        System.out.println("[DEBUG] SQLancer JAR path: " + sqlancerJar);
        SpringApplication.run(Main.class, args);

        Runtime.getRuntime().addShutdownHook(new Thread(() -> {
            System.out.println("[DEBUG] JVM shutdown detected. Stopping SQLancer...");
            stopSQLancer();
        }));
    }

    @Override
    public void run(String... args) {
        System.out.println("[DEBUG] Server is running on port " + port);
        System.out.println("[DEBUG] Current working directory: " + System.getProperty("user.dir"));

        startSQLancer(new String[] { "--num-threads", "4", "--timeout-seconds", "20000", "sqlite3", "--oracle", "NoREC"});
    }

    private static ProcessBuilder createSQLancerProcess(String[] args) {        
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

    public static void startSQLancer(String[] args) {
        if (sqlancerProcess != null) {
            resumeSQLancer();
            return;
        }
        
        System.out.println("[DEBUG] Starting SQLancer with args: " + String.join(" ", args));
        ProcessBuilder pb = createSQLancerProcess(args);
        try {
            sqlancerProcess = pb.start();
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    public static void resumeSQLancer() {
        if (sqlancerProcess == null) {
            System.out.println("[DEBUG] No SQLancer process to resume");
            return;
        }

        System.out.println("[DEBUG] Resuming SQLancer");
        try {
            long pid = sqlancerProcess.pid();
            ProcessBuilder pb = new ProcessBuilder("kill", "-CONT", Long.toString(pid));
            pb.start().waitFor();
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    public static void pauseSQLancer() {
        if (sqlancerProcess == null) {
            System.out.println("[DEBUG] No SQLancer process to pause");
            return;
        }

        System.out.println("[DEBUG] Pausing SQLancer");
        try {
            long pid = sqlancerProcess.pid();
            ProcessBuilder pb = new ProcessBuilder("kill", "-STOP", Long.toString(pid));
            pb.start().waitFor();
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    public static void stopSQLancer() {
        System.out.println("[DEBUG] Stopping SQLancer");
        if (sqlancerProcess != null) {
            sqlancerProcess.destroy();
        }
    }
}
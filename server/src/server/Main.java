package server;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.beans.factory.annotation.Autowired;

import server.model.Bug;
import server.model.Test;
import server.model.BugStatus;
import server.model.TestStatus;
import server.services.BugService;
import server.services.TestService;

import server.Logger;

/**
 * Main class for starting server and initializing websockets for communication with SQLancer.
 */
@SpringBootApplication
public class Main implements CommandLineRunner {

    public static SQLancer sqlancer;
    private static SocketServer socketServer;
    private static String sqlancerJar = "../target/sqlancer-2.0.0.jar";
    private int sqlancerPort = 8082;
    public static int seed = 0;
    private Logger logger = Logger.getInstance();
    public static Test currentTest;

    @Autowired
    TestService testService;

    @Autowired
    BugService bugService;

    @Value("${server.port:8081}")
    private int port;

    /**
     * Main entry point of the server.
     *
     * @param args Command-line arguments.
     */
    public static void main(String[] args) {
        SpringApplication.run(Main.class, args);

        Runtime.getRuntime().addShutdownHook(new Thread(() -> {
            System.out.println("[DEBUG] JVM shutdown detected. Stopping server...");
            stopServer();
        }));
    }

    /**
     * Runs the initialization logic after the server starts.
     *
     * @param args Command-line arguments passed to the application.
     */
    @Override
    public void run(String... args) {
        System.out.println("[DEBUG] Server is running on port " + port);
        System.out.println("[DEBUG] Current working directory: " + System.getProperty("user.dir"));
        System.out.println("[DEBUG] SQLancer JAR path: " + sqlancerJar);
        if (args.length > 0) {
            sqlancer = new SQLancer(args[0], testService);
        } else {
            sqlancer = new SQLancer(sqlancerJar, testService);
        }
        setupSocketHandlers();
        startSocketServer();
    }

    /**
     * Sets up socket handlers for bug reports and test updates.
     */
    private void setupSocketHandlers() {
        socketServer = new SocketServer(sqlancerPort);
        socketServer.setBugReportHandler(event -> {
            logger.log("[Server][Bug] StackTrace: " + event.getStackTrace() + ", Schema: " + event.getSchema());
            Bug bug = new Bug(currentTest, BugStatus.UNRESOLVED, event.getStackTrace(), Long.valueOf(seed),
                    event.getSchema());
            logger.log("[Server][Bug] Bug created: " + bug);
            bugService.createBugReport(bug);
        });
        socketServer.setTestUpdateHandler(event -> {
            logger.log("[Server][Test] Success: " + event.getNumSuccessfulActions() + ", Fail: "
                    + event.getNumUnsuccessfulActions() + ", Done: " + event.isCompleted());
            currentTest.setStatus(event.isCompleted() ? TestStatus.COMPLETED : TestStatus.IN_PROGRESS);
            testService.updateNumActions(event.getNumSuccessfulActions(), event.getNumUnsuccessfulActions());
        });
    }

    /**
     * Starts the socket server in a new thread.
     */
    private void startSocketServer() {
        new Thread(socketServer::start).start();
    }

    /**
     * Stops the SQLancer process and the socket server.
     */
    public static void stopServer() {
        if (sqlancer != null) {
            sqlancer.stop();
        }

        if (socketServer != null) {
            System.out.println("[DEBUG] Stopping socket server...");
            socketServer.stop();
        }
    }
}

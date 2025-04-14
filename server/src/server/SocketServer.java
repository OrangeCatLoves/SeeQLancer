package server;

import org.json.JSONObject;

import java.io.*;
import java.net.*;
import java.util.function.Consumer;

/**
 * Socket server for handling communication with SQLancer.
 */
public class SocketServer {

    private final int port;
    private ServerSocket serverSocket;
    private volatile boolean running = false;
    private Logger logger = Logger.getInstance();
    private Consumer<BugReportEvent> bugReportHandler;
    private Consumer<TestUpdateEvent> testUpdateHandler;

    /**
     * Constructs a SocketServer for the specified port.
     *
     * @param port Port number to listen on.
     */
    public SocketServer(int port) {
        this.port = port;
    }

    /**
     * Creates a new ServerSocket bound to the specified port.
     *
     * @param port Port number.
     * @return Created ServerSocket instance.
     * @throws IOException If an I/O error occurs.
     */
    public ServerSocket createServerSocket(int port) throws IOException {
        return new ServerSocket(port);
    }

    /**
     * Creates a BufferedReader for reading input from a given InputStream.
     *
     * @param is InputStream to read from.
     * @return BufferedReader for the InputStream.
     */
    public BufferedReader createBufferedReader(InputStream is) {
        return new BufferedReader(new InputStreamReader(is));
    }

    /**
     * Sets the handler for bug report events.
     *
     * @param handler Consumer to handle bug report events.
     */
    public void setBugReportHandler(Consumer<BugReportEvent> handler) {
        this.bugReportHandler = handler;
    }

    /**
     * Sets the handler for test update events.
     *
     * @param handler Consumer to handle test update events.
     */
    public void setTestUpdateHandler(Consumer<TestUpdateEvent> handler) {
        this.testUpdateHandler = handler;
    }

    /**
     * Returns whether the socket server is currently running.
     *
     * @return True if running, false otherwise.
     */
    public boolean isRunning() {
        return running;
    }

    /**
     * Starts the socket server and listens for incoming connections and messages.
     */
    public void start() {
        try {
            serverSocket = new ServerSocket(port);
            System.out.println("[DEBUG] Socket server started on port " + port);
            running = true;
        } catch (IOException e) {
            System.err.println("[ERROR] Failed to start socket server on port " + port + ": " + e.getMessage());
            return;
        }

        while (running) {
            try (Socket clientSocket = serverSocket.accept();
                 BufferedReader in = new BufferedReader(new InputStreamReader(clientSocket.getInputStream()))) {
                System.out.println("[DEBUG] Sqlancer connected");
                String line;
                while ((line = in.readLine()) != null) {
                    logger.log("[Socket][SQLancer Message] " + line);
                    JSONObject message = new JSONObject(line);
                    String type = message.getString("type");
                    JSONObject data = message.getJSONObject("data");

                    if ("bugReport".equals(type) && bugReportHandler != null) {
                        BugReportEvent event = new BugReportEvent(data.getString("stackTrace"), data.getString("schema"));
                        bugReportHandler.accept(event);
                    } else if ("testUpdate".equals(type) && testUpdateHandler != null) {
                        TestUpdateEvent event = new TestUpdateEvent(
                                data.getLong("numSuccessfulActions"),
                                data.getLong("numUnsuccessfulActions"),
                                data.getBoolean("isCompleted")
                        );
                        testUpdateHandler.accept(event);
                    }
                }
            } catch (SocketException e) {
                if (serverSocket.isClosed()) {
                    System.out.println("[DEBUG] Socket server closed, exiting loop");
                    break;
                }
                System.err.println("Client disconnected: " + e.getMessage());
            } catch (IOException e) {
                System.err.println("Error reading from client: " + e.getMessage());
            }
        }
        System.out.println("[DEBUG] Socket server stopped");
    }

    /**
     * Stops the socket server and closes the server socket.
     */
    public void stop() {
        if (running) {
            try {
                serverSocket.close();
                running = false;
            } catch (IOException e) {
                System.err.println("[ERROR] Error closing socket server: " + e.getMessage());
            }
        }
    }

    /**
     * Event representing a bug report received from SQLancer.
     */
    public static class BugReportEvent {

        /** Stack trace of the reported bug */
        private final String stackTrace;

        /** Schema at the time of the bug report */
        private final String schema;

        /**
         * Constructs a BugReportEvent with the specified stack trace and schema.
         *
         * @param stackTrace Stack trace of the bug.
         * @param schema Schema when the bug occurred.
         */
        public BugReportEvent(String stackTrace, String schema) {
            this.stackTrace = stackTrace;
            this.schema = schema;
        }

        /**
         * Returns the stack trace associated with the bug.
         *
         * @return Stack trace string.
         */
        public String getStackTrace() {
            return stackTrace;
        }

        /**
         * Returns the schema associated with the bug.
         *
         * @return Schema string.
         */
        public String getSchema() {
            return schema;
        }
    }

    /**
     * Event representing a test update received from SQLancer.
     */
    public static class TestUpdateEvent {

        /** Number of successful actions performed during the test */
        private final long numSuccessfulActions;

        /** Number of unsuccessful actions performed during the test */
        private final long numUnsuccessfulActions;

        /** Flag indicating whether the test is completed */
        private final boolean isCompleted;

        /**
         * Constructs a TestUpdateEvent with the specified information.
         *
         * @param numSuccessfulActions Number of successful actions.
         * @param numUnsuccessfulActions Number of unsuccessful actions.
         * @param isCompleted True if the test is completed, false otherwise.
         */
        public TestUpdateEvent(long numSuccessfulActions, long numUnsuccessfulActions, boolean isCompleted) {
            this.numSuccessfulActions = numSuccessfulActions;
            this.numUnsuccessfulActions = numUnsuccessfulActions;
            this.isCompleted = isCompleted;
        }

        /**
         * Returns the number of successful actions.
         *
         * @return Number of successful actions.
         */
        public long getNumSuccessfulActions() {
            return numSuccessfulActions;
        }

        /**
         * Returns the number of unsuccessful actions.
         *
         * @return Number of unsuccessful actions.
         */
        public long getNumUnsuccessfulActions() {
            return numUnsuccessfulActions;
        }

        /**
         * Returns whether the test has completed.
         *
         * @return True if the test is completed, false otherwise.
         */
        public boolean isCompleted() {
            return isCompleted;
        }
    }
}

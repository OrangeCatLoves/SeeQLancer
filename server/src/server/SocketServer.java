package server;

import org.json.JSONObject;

import java.io.*;
import java.net.*;
import java.util.function.Consumer;

import server.Logger;

public class SocketServer {
    private final int port;
    private ServerSocket serverSocket;
    private volatile boolean running = false;
    private Logger logger = Logger.getInstance();

    private Consumer<BugReportEvent> bugReportHandler;
    private Consumer<TestUpdateEvent> testUpdateHandler;

    public SocketServer(int port) {
        this.port = port;
    }

    public ServerSocket createServerSocket(int port) throws IOException {
        return new ServerSocket(port);
    }

    public BufferedReader createBufferedReader(InputStream is) {
        return new BufferedReader(new InputStreamReader(is));
    }

    public void setBugReportHandler(Consumer<BugReportEvent> handler) {
        this.bugReportHandler = handler;
    }

    public void setTestUpdateHandler(Consumer<TestUpdateEvent> handler) {
        this.testUpdateHandler = handler;
    }

    public boolean isRunning() {
        return running;
    }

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

    public static class BugReportEvent {
        private final String stackTrace;
        private final String schema;

        public BugReportEvent(String stackTrace, String schema) {
            this.stackTrace = stackTrace;
            this.schema = schema;
        }

        public String getStackTrace() {
            return stackTrace;
        }

        public String getSchema() {
            return schema;
        }
    }

    public static class TestUpdateEvent {
        private final long numSuccessfulActions;
        private final long numUnsuccessfulActions;
        private final boolean isCompleted;

        public TestUpdateEvent(long numSuccessfulActions, long numUnsuccessfulActions, boolean isCompleted) {
            this.numSuccessfulActions = numSuccessfulActions;
            this.numUnsuccessfulActions = numUnsuccessfulActions;
            this.isCompleted = isCompleted;
        }

        public long getNumSuccessfulActions() {
            return numSuccessfulActions;
        }

        public long getNumUnsuccessfulActions() {
            return numUnsuccessfulActions;
        }

        public boolean isCompleted() {
            return isCompleted;
        }
    }
}
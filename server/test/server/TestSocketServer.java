package server;

import org.json.JSONObject;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.io.PrintWriter;
import java.net.Socket;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.TimeUnit;
import java.util.function.Consumer;

import static org.junit.jupiter.api.Assertions.*;

public class TestSocketServer {

    private SocketServer socketServer;
    private static final int PORT = 12345;
    private Thread serverThread;
    private CountDownLatch bugReportLatch;
    private CountDownLatch testUpdateLatch;

    private SocketServer.BugReportEvent capturedBugReportEvent;
    private SocketServer.TestUpdateEvent capturedTestUpdateEvent;

    /**
     * Sets up the test environment before each test.
     */
    @BeforeEach
    void setUp() {
        socketServer = new SocketServer(PORT);
        bugReportLatch = new CountDownLatch(1);
        testUpdateLatch = new CountDownLatch(1);

        socketServer.setBugReportHandler(event -> {
            capturedBugReportEvent = event;
            bugReportLatch.countDown();
        });
        socketServer.setTestUpdateHandler(event -> {
            capturedTestUpdateEvent = event;
            testUpdateLatch.countDown();
        });

        serverThread = new Thread(() -> socketServer.start());
        serverThread.start();

        sleep(100);
    }

    /**
     * Tears down the test environment after each test.
     */
    @AfterEach
    void tearDown() {
        socketServer.stop();
        serverThread.interrupt();
        try {
            serverThread.join(1000); 
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }
    }

    /**
     * Tests if the server starts successfully and can accept connections.
     * @throws Exception
     */
    @Test
    void testStartServerSuccessfully() throws Exception {
        assertTrue(socketServer.isRunning(), "Server should be running after start");

        try (Socket client = new Socket("localhost", PORT)) {
            assertTrue(client.isConnected(), "Client should connect to the server");
        }
    }

    /**
     * Tests if the server can handle a bug report message.
     * @throws Exception
     */
    @Test
    void testHandleBugReportMessage() throws Exception {
        // Prepare bug report JSON sample
        String bugReportJson = new JSONObject()
                .put("type", "bugReport")
                .put("data", new JSONObject()
                        .put("stackTrace", "NullPointerException at line 42")
                        .put("schema", "CREATE TABLE test (id INT)"))
                .toString();

        // Send the message via a client socket
        try (Socket client = new Socket("localhost", PORT);
             PrintWriter out = new PrintWriter(client.getOutputStream(), true)) {
            out.println(bugReportJson);
        }

        // Wait for the handler to process the message
        assertTrue(bugReportLatch.await(1, TimeUnit.SECONDS), "Bug report handler should be called");
        assertNotNull(capturedBugReportEvent, "Bug report event should be captured");
        assertEquals("NullPointerException at line 42", capturedBugReportEvent.getStackTrace());
        assertEquals("CREATE TABLE test (id INT)", capturedBugReportEvent.getSchema());
    }

    /**
     * Tests if the server can handle a test update message.
     * @throws Exception
     */
    @Test
    void testHandleTestUpdateMessage() throws Exception {
        // Prepare test update JSON sample
        String testUpdateJson = new JSONObject()
                .put("type", "testUpdate")
                .put("data", new JSONObject()
                        .put("numSuccessfulActions", 10)
                        .put("numUnsuccessfulActions", 2)
                        .put("isCompleted", true))
                .toString();

        // Send the message via a client socket
        try (Socket client = new Socket("localhost", PORT);
             PrintWriter out = new PrintWriter(client.getOutputStream(), true)) {
            out.println(testUpdateJson);
        }

        // Wait for the handler to process the message
        assertTrue(testUpdateLatch.await(1, TimeUnit.SECONDS), "Test update handler should be called");
        assertNotNull(capturedTestUpdateEvent, "Test update event should be captured");
        assertEquals(10, capturedTestUpdateEvent.getNumSuccessfulActions());
        assertEquals(2, capturedTestUpdateEvent.getNumUnsuccessfulActions());
        assertTrue(capturedTestUpdateEvent.isCompleted());
    }

    /**
     * Tests if the server can handle a malformed message gracefully.
     * @throws Exception
     */
    @Test
    void testSocketExceptionOnClientDisconnect() throws Exception {
        try (Socket client = new Socket("localhost", PORT)) {
            // Client connects and then closes immediately 
        }

        sleep(100);

        assertTrue(socketServer.isRunning(), "Server should still be running after client disconnect");
    }

    // Utility to sleep without throwing InterruptedException
    private void sleep(long millis) {
        try {
            Thread.sleep(millis);
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }
    }
}